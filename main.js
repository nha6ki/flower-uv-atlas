'use strict'
const $=id=>document.getElementById(id)
const samples=evidence
const base=$('base'),uv=$('uv'),slider=$('split'),photo=$('photo')
const ctx=base.getContext('2d',{willReadFrequently:true}),layer=uv.getContext('2d')
const low=document.createElement('canvas'),size=base.width
low.width=low.height=224
const lc=low.getContext('2d')
let kind='',sampleId='',active=null,generation=0
function press(group,attr,value){
 for(const item of $(group).children)item.setAttribute('aria-pressed',item.dataset[attr]===value)
}
function paint(){
 if(!active)return
 const {original,mask,field}=active
 const pixels=original.data,support=new Uint8Array(size*size)
 for(let i=0;i<pixels.length;i+=4){
   if(!mask[i+3])continue
   const r=pixels[i],g=pixels[i+1],b=pixels[i+2]
   // Bilinear interpolation softens boundaries. Clip it again at output
   // resolution so interpolation cannot carry colour into a protected hole.
   const p=i/4,u=(p%size+.5)/size,v=((p/size|0)+.5)/size
   const a=Math.floor(224*u),b0=Math.floor(224*v)
   if(!field.width&&!field.alpha[b0*224+a])continue
   if(g>r+17&&g>b+12||kind==='F47'&&(b<r+3||g<r)||kind==='J039'&&(r<169||g<147))continue
   if(['K','U','sun'].includes(kind)&&!projection92.yellow(r,g,b,kind))continue
   support[p]=mask[i+3]
 }
 active.support=support
 active.result=blueTit.plate(active,size,layer.createImageData(size,size))
 ctx.putImageData(original,0,0)
 layer.putImageData(active.result,0,0)
}
function project(){
 if(!active)return
 const {field}=active
 const im=field.width?layer.createImageData(size,size):lc.createImageData(224,224),curve=profile98(kind,sampleId)
 const ramp=texture21(kind,field,curve,field.width||224)
 for(let j=0;j<field.alpha.length;j++)if(field.alpha[j]){
   im.data[j*4]=ramp[j]
   im.data[j*4+3]=field.alpha[j]
 }
 if(field.width){active.mask=im.data;paint();return}
 lc.putImageData(im,0,0)
 layer.clearRect(0,0,size,size)
 layer.drawImage(low,0,0,size,size)
 active.mask=layer.getImageData(0,0,size,size).data
 paint()
}
function render(img){
 const [x,y,zoom]=atlasIndex[kind][3],w=img.naturalWidth,h=img.naturalHeight,side=Math.min(w,h)*zoom
 const dx=Math.max(0,Math.min(w-side,w*x-side/2)),dy=Math.max(0,Math.min(h-side,h*y-side/2))
 ctx.drawImage(img,dx,dy,side,side,0,0,size,size)
 const original=ctx.getImageData(0,0,size,size)
 if(outlines201[kind])active={original,field:atlasField(kind,original.data,size)}
 else{
  lc.drawImage(base,0,0,224,224)
  const lowRGB=lc.getImageData(0,0,224,224).data
  active={original,lowRGB,field:atlasField(kind,lowRGB)}
 }
 project()
}
function sources(s,ref){
 renderSources(kind)
 sampleId=s.examples.find(r=>r.id===ref)?.id||s.examples[0].id
 atlasUI.examples(kind,sampleId,id=>{
  sampleId=id
  if(photo.dataset.mode==='visible')mode('uv')
  project()
 })
}
async function choose(k,ref=''){
 kind=k
 const now=++generation,s=samples[k],img=new Image()
 $('error').textContent=''
 photo.setAttribute('aria-busy','true')
 atlasUI.mark(k)
 active=null;ctx.clearRect(0,0,size,size);layer.clearRect(0,0,size,size)
 atlasUI.displayName($('name'),s.name);$('latin').textContent=s.latin;$('caption').textContent=(k==='J042'?'手前の一輪に注目してください。':'')+caption98(k)
 base.setAttribute('aria-label',s.name+'を人の色覚で表示（元の写真）')
 uv.setAttribute('aria-label',s.name+'を鳥の色覚で表示')
 split()
 sources(s,ref)
 history.replaceState(null,'','#'+k)
 img.src=(k==='K'?'':'photos/')+k+'.jpg'
 try{await img.decode();if(generation===now)render(img)}
 catch{if(generation===now)$('error').textContent='写真を表示できません。花を選び直してください。'}
 finally{if(generation===now)photo.removeAttribute('aria-busy')}
}
function split(){
 const v=+slider.value,comparing=photo.dataset.mode==='split'
 photo.style.setProperty('--split',v+'%')
 photo.style.setProperty('--offset',v+'cqw')
 slider.setAttribute('aria-valuetext','人の色覚 '+v+'%、'+document.querySelector('.right').textContent+' '+(100-v)+'%')
 document.querySelector('.left').style.visibility=comparing&&v<32?'hidden':'visible'
 document.querySelector('.right').style.visibility=comparing&&v>68?'hidden':'visible'
}
function mode(v){
 photo.dataset.mode=v
 press('modes','view',v)
 split()
}
const keys=Object.keys(automaticFlowers).filter(k=>samples[k]?.latin===automaticFlowers[k]&&samples[k].examples.length)
function stepFlower(delta){
 const row=$('choices'),current=row.querySelector('[aria-pressed=true]')
 const items=[...row.children]
 items[(items.indexOf(current)+items.length+delta)%items.length]?.click()
}
$('prev').onclick=()=>stepFlower(-1)
$('next').onclick=()=>stepFlower(1)
atlasUI.mount(k=>{if(kind!==k||!active)choose(k,kind===k?sampleId:'')})
for(const el of $('modes').children)el.onclick=()=>{
 const v=el.dataset.view
 if(v==='split'&&photo.dataset.mode===v)slider.value='50'
 mode(v)
}
slider.oninput=split
// Only remember the atlas controls in this tab, never a camera frame or a user image.
const key='flower-atlas:controls:v3'
addEventListener('pagehide',()=>{
 try{sessionStorage.setItem(key,JSON.stringify({kind,ref:sampleId,mode:photo.dataset.mode,position:slider.value}))}catch{}
})
let state={}
try{state=JSON.parse(sessionStorage.getItem(key))||{}}catch{}
slider.value=state.position??50
mode(['visible','split','uv','pair'].includes(state.mode)?state.mode:'uv')
function route(){
 const [section,id]=location.hash.slice(1).split(':')
 const linked=['sources','rights'].includes(section)
 const requested=linked?id:section
 const k=keys.includes(requested)?requested:kind|| (keys.includes(state.kind)?state.kind:'sun')
 if(k!==kind)choose(k,state.kind===k?state.ref:'')
 if(section==='rights')atlasUI.openTerms()
 else if(section==='sources'){
  $('sources').focus({preventScroll:true})
  $('sources').scrollIntoView({block:'start'})
 }else if(section==='main')$('main').scrollIntoView()
 history.replaceState(null,'','#'+k)
}
addEventListener('hashchange',route)
route()
// Refresh an existing offline camera during a visit to the atlas.
// Do not download a camera model for visitors who have never opened it.
if('serviceWorker' in navigator){
 const cameraScope=new URL('lab/',location.href).href
 navigator.serviceWorker.getRegistration(cameraScope).then(reg=>{
  if(reg?.scope===cameraScope&&reg.active?.scriptURL===cameraScope+'sw.js')return reg.update()
 }).catch(()=>{})
}
