// Adapt the independently trained 112² foreground grid to the tracker.
// Coordinates in the tracker stay in the original frame even for a local crop.
const field98=(()=>{
 let model
 function init(){
  if(!model){
   model=loadWeights98()
   const labels=new Set(model.labels)
   if(!Object.keys(automaticFlowers).every(k=>labels.has(k)&&automaticFlowers[k]===flora[k]?.latin))throw Error('Species mismatch')
  }
  return model
 }
 function search(rgb,small=false){
  const list=[]
  init().detect(rgb,(o,score)=>{
   const side=Math.min(1,Math.max(o.rx,o.ry)/100)
   const b=[(o.x+.5)/224,(o.y+.5)/224,side,score]
   b.region=o
   list.push(b)
  },small)
  return list.sort((a,b)=>b[3]-a[3]).slice(0,12)
 }
 function central(b){return Math.hypot(b[0]-.5,b[1]-.5)<=36/112}
 function crop(rgb,b,width){
  const w=width??Math.min(224,Math.max(48,Math.round(224*b[2]*1.38)))
  const pos=v=>Math.min(224-w,Math.max(0,Math.round(v*224-w/2)))
  const x=pos(b[0]),y=pos(b[1]),local=new Uint8Array(rgb.length)
  for(let j=0;j<224;j++)for(let i=0;i<224;i++){
   const from=3*((y+Math.floor((j+.5)*w/224))*224+x+Math.floor((i+.5)*w/224))
   const at=(j*224+i)*3
   for(let c=0;c<3;c++)local[at+c]=rgb[from+c]
  }
  return {local,x,y,w}
 }
 // Only close a small enclosed hole at the centroid. Never cross the exterior.
 function closeCentre(mask){
  let n=0,x=0,y=0
  for(let i=0;i<mask.length;i++)if(mask[i]){n++;x+=i%112;y+=i/112|0}
  if(!n)return
  const seed=Math.round(y/n)*112+Math.round(x/n)
  if(mask[seed])return
  const q=[seed],seen=new Uint8Array(12544)
  seen[seed]=1
  for(let j=0;j<q.length;j++){
   const i=q[j]
   if(q.length>.18*n||i<112||i>=12432||!(i%112)||i%112===111)return
   for(const k of [i-112,i+112,i-1,i+1])if(!mask[k]&&!seen[k]){seen[k]=1;q.push(k)}
  }
  for(const i of q)mask[i]=1
 }
 // Preserve the original foreground coordinates. A second view is only
 // evidence for the full-frame winner, never a new target or another vote.
 function reflected(model,rgb){
   const mirror=new Uint8Array(rgb.length)
   for(let i=0;i<224*224;i++){
    const j=3*(i+223-2*(i%224))
    for(let c=0;c<3;c++)mirror[j+c]=rgb[3*i+c]
   }
   return model.identify(mirror)
 }
 function identifyCentral(rgb,b){
  const model=init(),a=model.identify(rgb)
  if(a.veto||!Object.hasOwn(automaticFlowers,a.top))return a
  if(a.accepted!=='-'){
   // A marginal yellow hawksbeard prediction must survive reflection.
   if(a.top==='J035'&&a.gap<.22){
    const z=reflected(model,rgb)
    if(z.top!==a.top||z.gap<.10||z.delta<-.06)return {...a,accepted:'-',veto:true}
   }
   if((a.gap<.065&&a.contrast<.23)||a.contrast<.025)return {...a,accepted:'-',veto:true}
   return a
  }
  // A second orientation can confirm a near miss. Never switch species,
  // count the second view as another frame, or promote an inactive class.
  if(['K','J033','J019','J036','J041','A32','A26','F48'].includes(a.top)&&
     a.delta>=-.10&&a.gap>=.16&&a.contrast>=.08&&b[2]>.15){
   const z=reflected(model,rgb)
   if(!z.veto&&z.top===a.top&&z.gap>=.16&&z.contrast>=.08&&z.delta>=-.10&&a.delta+z.delta>=-.14)
    return {...a,accepted:a.top}
  }
  if(a.top==='J035'&&a.gap<.14)return a
  const side=b[2],offset=Math.hypot(b[0]-.5,b[1]-.5)
  if(side<.17||side>=.85||offset>.17||a.delta<-.16||a.gap<.10||a.contrast<.13)return a
  // The small-flower floor retains context. Larger flowers keep their petal tips.
  const width=Math.min(214,Math.max(110,Math.round(224*(.34+.95*side))))
  const z=model.identify(crop(rgb,b,width).local)
  if(z.veto||z.top!==a.top||z.gap<.10||z.contrast<.13||a.delta+z.delta<-.08)return a
  return {...a,accepted:a.top}
 }
 function focus(rgb,b,list){
  const mask=new Uint8Array(112*112),ids=new Uint8Array(mask.length)
  const cell=i=>Math.floor(i/448)*112+((i%224)>>1)
  list.forEach((box,j)=>{if(box.region)for(const i of box.region.pixels)ids[cell(i)]=j+1})
  const local=b.manual||b!==list.find(central)
  const frame=local?crop(rgb,b):null
  if(b.manual){
   const reg=init().detect(frame.local)
   if(reg){
    for(const i of reg.pixels){
     const u=frame.x+((i%224)+.5)*frame.w/224,v=frame.y+((i/224|0)+.5)*frame.w/224
     mask[(v>>1)*112+(u>>1)]=1
    }
   }
  }else for(const i of b.region.pixels)mask[cell(i)]=1
  closeCentre(mask)
  const result=local?init().identify(frame.local):identifyCentral(rgb,b)
  // Keep all model classes in the ranking. An inactive winner cancels old
  // votes on both central and tapped flowers. Never promote the runner-up.
  if(!Object.hasOwn(automaticFlowers,result.top))return {mask,ids,uv:'-',ok:false,veto:true}
  // The eggplant profile describes purple flowers only. Veto pale nightshades.
  if(result.accepted==='A29'){
   let n=0,violet=0
   for(let i=0;i<mask.length;i++)if(mask[i]){
    const j=(448*(i/112|0)+2*(i%112))*3
    n++
    if(rgb[j+2]>80&&rgb[j+2]>rgb[j+1]+14&&rgb[j]>rgb[j+1]+6)violet++
   }
   if(!n||violet<n*.08)return {mask,ids,uv:'-',ok:false,veto:true}
  }
  return {mask,ids,uv:result.accepted,ok:result.accepted!=='-',veto:result.veto}
 }
 return {init,search,central,focus}
})()
