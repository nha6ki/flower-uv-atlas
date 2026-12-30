// Shared photo, camera and atlas projection. t=0 denotes the UV-bright endpoint.
// All distances refer to the input mask. Geometry never consults the UV profile.
const projection92=(()=>{
 const tau=2*Math.PI,clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
 // The three petal-only references describe yellow flowers. Constrain their
 // support with visible colour only when the yellow form is actually present.
 function yellow(r,g,b,k){
  const sun=k==='sun'
  return r>86&&g>53&&r-b>50&&g-b>29&&r>g*(sun ? .91 : .79)&&g>r*(sun ? .47 : .54)
 }
 // For the new profiles only, withhold an overlay on foliage or an unsupported colour.
 function plausible(kind,r,g,b){
  // The classifier and the foreground model may both respond to a cluster.
  // Keep support only on a compatible visible surface, including legacy J classes.
  if(g>r+17&&g>b+12)return false
  if(kind[0]==='J'){
   if(kind==='J018')return b>100&&b>g+14&&b>=r*.65
   if(kind==='J015')return b>80&&b>g+10&&b>=r-7
   if(kind==='J006'||kind==='J022')return b>75&&b>g+7&&r>g+2||Math.min(r,g,b)>158&&Math.abs(r-b)<42
   if(kind==='J020')return r>96&&b>g-13&&Math.abs(r-b)<59
   if(kind==='J003'||kind==='J005'||kind==='J007')return Math.min(r,g,b)>107&&Math.max(r,g,b)-Math.min(r,g,b)<51&&b>=g-28
   if(kind==='J033')return r>135&&g>129&&r>=g-15&&g>b+10&&r>b+7&&g>r*.76
   if(kind==='J039')return r>167&&g>145&&r>=g-7&&g>b+22&&r-b>28&&g>r*.77
   return r>102&&g>74&&r>=g-5&&g>b+44&&r-b>66&&g>r*.58
  }
  if(kind==='G02'||kind==='G04')return b>76&&b>g+8&&r>g+8
  if(kind==='G05')return Math.min(r,g,b)>111&&r>154&&g>150&&b>g-62&&Math.abs(r-g)<33
  if(kind==='G07')return b>97&&b>r+6&&b>g-5||Math.min(r,g,b)>173&&Math.abs(b-r)<22&&b>g-9
  if(kind==='G12')return b>84&&b>g+9&&b>r-15
  if(kind==='G30')return r>84&&r>g+38&&g<.69*r&&b<.84*r
  if(kind==='G25')return r>96&&r>g+38&&r>b+9
  if(kind==='G10'||kind==='G15')return r>117&&r>g&&g>b+18&&r>b+57
  if(kind==='G09')return r>130&&r>=g-2&&g>b+59&&r-b>80&&g>r*.65
  if(kind==='G21')return yellow(r,g,b,kind)
  if(kind==='F07')return b>85&&b>g+14&&b>=r-24||r>130&&r>=g-3&&yellow(r,g,b,kind)||Math.min(r,g,b)>164&&Math.abs(r-b)<26
  if(kind==='F15'||kind==='F44')return yellow(r,g,b,kind)
  if(kind==='F21')return r>100&&r>g+35&&r>b+40
  if(['F39','F47','F61'].includes(kind))return Math.min(r,g,b)>102&&Math.max(r,g,b)-Math.min(r,g,b)<71
  if(kind==='F48')return r>105&&r>g+43&&b>g+8&&b>r*.37
  if(kind==='F50')return b>82&&b>g+12&&b>r-10
  if(kind==='F51')return r>104&&r>g-8&&b>g-17&&Math.abs(b-r)<70
  if(kind==='F58')return r>110&&r>g+30&&g>b+16
  if(kind==='E30')return r>110&&r>g+11&&g>b+6&&r>b+36
  if(['E38','E40','E49'].includes(kind))return Math.min(r,g,b)>98&&Math.max(r,g,b)-Math.min(r,g,b)<74
  if(['E41','E42','E53'].includes(kind))return b>76&&b>g+5&&b>r-18
  if(kind==='E46')return r>92&&r>g+16&&b>g+5
  if(kind==='E54')return r>140&&r>=g*.99&&b<r*.58&&yellow(r,g,b,kind)
  if(['E52','E56'].includes(kind))return yellow(r,g,b,kind)
  if(kind==='D01')return Math.min(r,g)>102&&r>g-10&&r>b-42
  if(kind==='D02')return r>95&&r>g+17||Math.min(r,g,b)>146&&Math.max(r,g,b)-Math.min(r,g,b)<56
  if(kind==='D03'||kind==='D04'||kind==='D11')return b>83&&b>g+6&&b>r-21
  if(kind==='D05'||kind==='D10')return Math.min(r,g,b)>98&&Math.max(r,g,b)-Math.min(r,g,b)<80
  if(kind==='D16'||kind==='D18')return yellow(r,g,b,kind)
  if(kind==='B21')return r>82&&r>g+25&&r>b+12
  if(kind==='B35'||kind==='B07'||kind==='B19')return b>75&&b>g+5&&b>r-40
  if(kind==='B05'||kind==='B10')return Math.min(r,g,b)>100&&Math.max(r,g,b)-Math.min(r,g,b)<76
  if(kind==='B27')return r>115&&r>=g-5&&b>=g-28
  if(kind.startsWith('B'))return r>70&&r>=g-6&&(r>g+12||b>=g-15)
  if(kind==='A27')return b>70&&b>g+17&&b>r+18
  if(kind==='A28')return b>65&&b>g+6&&b>r||Math.min(r,g,b)>170&&b>=g&&b>=r
  if(kind==='A29')return b>65&&b>g+9&&r>g+2
  if(kind==='A30')return r>98&&r>g*1.12&&r>b+29
  if(kind==='A32')return r>100&&g>100&&b>100&&Math.max(r,g,b)-Math.min(r,g,b)<62
  return r>78&&b>67&&r>=g-3&&b>=g-13&&r-b<74&&(r>g+12||Math.min(r,g,b)>150)
 }
 // Locate a darker, browner disk within the detected head. Use it only
 // when it forms a compact cluster near the detection centre.
 function disk(o,kind){
  const {labels,rgb,w,h,cx,cy}=o
  const R=Math.sqrt(labels.reduce((n,v)=>n+!!v,0)/Math.PI),sun=kind==='sun'
  let x=cx,y=cy,total=0
  const cap=R*(sun?.63:.40)
  for(let pass=0;pass<2;pass++){
   let sx=0,sy=0
   total=0
   for(let i=0;i<labels.length;i++){
    const a=i%w,b=i/w|0
    if(!labels[i]||(a-x)**2+(b-y)**2>cap*cap)continue
    const j=6*(b*2*w+a),r=rgb[j],g=rgb[j+1],z=rgb[j+2]
    if(r>g&&r>z&&((g<.61*r&&g<(sun?130:100))||r<126&&g<93)){
     sx+=a;sy+=b;total++
    }
   }
   if(!total)return o
   x=sx/total;y=sy/total
  }
  const radius=Math.sqrt(total/Math.PI)
  if(radius<.09*R||radius>.85*cap||Math.hypot(x-cx,y-cy)>.28*R)return o
  const next=labels.slice(),protect=Math.min(sun?cap:.215*R,1.16*radius)
  for(let i=0;i<next.length;i++)if(next[i]){
   next[i]=Math.hypot(i%w-x,(i/w|0)-y)<protect?2:1
  }
  return {...o,cx:x,cy:y,anchor:true,labels:next}
 }
 // Repair only fully enclosed holes near the centre, when their visible
 // colour is consistent with the organ. Never bridge an open petal gap.
 function enclosed(o,kind){
  if(!['A32','J033','F48','A26'].includes(kind)||o.rgb?.length!==12*o.w*o.h)return o
  const {w,h,cx,cy,rgb}=o,labels=o.labels.slice(),seen=new Uint8Array(w*h)
  const n=labels.reduce((s,x)=>s+!!x,0),r2=n/Math.PI
  for(let i=0;i<labels.length;i++){
   if(labels[i]||seen[i])continue
   const q=[i];seen[i]=1
   let good=0,open=false
   for(let j=0;j<q.length;j++){
    const k=q[j],x=k%w,y=k/w|0
    if(!x||x===w-1||!y||y===h-1||(x-cx)**2+(y-cy)**2>.52*r2)open=true
    const t=6*(y*2*w+x),r=rgb[t],g=rgb[t+1],b=rgb[t+2]
    if(kind==='F48'?g>60&&g>b+14:kind==='A26'?r>80&&r>g:r>110&&g>65&&g>b+10)good++
    for(const v of [k-w,k+w,x?k-1:-1,x+1<w?k+1:-1]){
     if(v>=0&&v<labels.length&&!seen[v]&&!labels[v]){seen[v]=1;q.push(v)}
    }
   }
   if(!open&&q.length<=n*.32&&good>=.75*q.length)for(const k of q)labels[k]=1
  }
  // The daisy's yellow disk may be connected to an open gap between
  // white rays. Require surrounding white petals in at least 9 sectors.
  if(kind==='A32'){
   const sectors=new Set(),disk=[]
   for(let i=0;i<labels.length;i++){
    const x=i%w,y=i/w|0,dx=x-cx,dy=y-cy,j=6*(y*2*w+x)
    const r=rgb[j],g=rgb[j+1],b=rgb[j+2]
    if(labels[i]&&plausible(kind,r,g,b)&&dx*dx+dy*dy>.28*r2)
     sectors.add(Math.floor(12*(Math.atan2(dy,dx)/tau+1))%12)
    if(dx*dx+dy*dy<.46*r2&&r>110&&g>65&&g>b+30&&r>=g-7)disk.push(i)
   }
   if(sectors.size>=9&&disk.length>=.045*n&&disk.length<=.38*n){
    for(const i of disk)labels[i]=1
   }
  }
  return {...o,labels}
 }
 // The projected support of several blooms tends to be elongated or sparse.
 function compact(data,w,kind){
  if(!['J015','J018','D18','J041','J042','K','J035','J033','A26','F48'].includes(kind))return true
  let n=0,x=0,y=0,xx=0,xy=0,yy=0,l=w,r=0,t=w,b=0
  for(let j=3;j<data.length;j+=4)if(data[j]>=128){
   const u=(j>>2)%w,v=(j>>2)/w|0
   n++;x+=u;y+=v;xx+=u*u;xy+=u*v;yy+=v*v
   l=Math.min(l,u);r=Math.max(r,u);t=Math.min(t,v);b=Math.max(b,v)
  }
  if(n<250)return false
  xx-=x*x/n;xy-=x*y/n;yy-=y*y/n
  const q=Math.hypot(xx-yy,2*xy)
  const aspect=kind==='J035'?1.36:1.45
  if(kind==='J033'&&n<.55*(r-l+1)*(b-t+1))return false
  return xx+yy+q<=aspect**2*(xx+yy-q)&&
   (kind!=='J015'||n>.52*(r-l+1)*(b-t+1))
 }
 function refine(o,kind){
  if((kind==='sun'||kind==='D18')&&o.rgb?.length===12*o.w*o.h)o=disk(o,kind)
  const {labels,rgb,w,h,cx,cy}=o
  if(!rgb||rgb.length!==12*w*h)return o
  if(/^(A(2[4-9]|30|32)|[BDEFG][0-9]{2}|J\d{3})$/.test(kind)){
   const weights=new Uint8Array(4*w*h)
   let hit=0,n=0
   for(let j=0;j<weights.length;j++){
    if(!labels[(j%(2*w)>>1)+(j/(4*w)|0)*w])continue
    n++
    if(plausible(kind,rgb[3*j],rgb[3*j+1],rgb[3*j+2])){weights[j]=1;hit++}
   }
   const stride=2*w,limit=Math.sqrt(n/Math.PI),queue=new Int32Array(hit)
   // Reject outlying islands. Use distance to the closest pixel so a long
   // petal touching the centre is not truncated at a circular boundary.
   let kept=0,edges=0,largest=0,bright=0
   for(let i=0;i<weights.length;i++)if(weights[i]===1){
    let m=1,near=Infinity
    queue[0]=i;weights[i]=2
    for(let j=0;j<m;j++){
     const v=queue[j],x=v%stride,y=v/stride|0
     near=Math.min(near,(x-2*cx)**2+(y-2*cy)**2)
     for(const t of [v-stride,v+stride,x?v-1:-1,x+1<stride?v+1:-1]){
      if(weights[t]===1){weights[t]=2;queue[m++]=t}
     }
    }
    const keep=m>=Math.max(7,n*.003)&&near<(.82*limit+2)**2
    if(keep)largest=Math.max(largest,m)
    for(let j=0;j<m;j++){
     const v=queue[j],x=v%stride,y=v/stride|0
     if(!keep)weights[v]=0
     else{
      kept++;if(rgb[3*v]>191&&rgb[3*v+1]>190)bright++
      edges|=(!x?1:0)|(x===stride-1?2:0)|(!y?4:0)|(y===2*h-1?8:0)
     }
    }
   }
   // Confirm a single flower before extending the support to its centre.
   // Radial sectors are relative to the detected mask, not to the frame.
   if(['J033','J019','J036','J041','A32','A26','F48'].includes(kind)){
    const sectors=new Uint32Array(12)
    let ax=0,ay=0,core=0
    for(let j=0;j<weights.length;j++)if(weights[j]){
     const x=j%stride-2*cx,y=(j/stride|0)-2*cy
     sectors[Math.floor(12*(Math.atan2(y,x)/tau+1))%12]++
     ax+=x;ay+=y
    }
    const filled=sectors.filter(v=>v>kept*.012).length
    // Reject small partial blooms and neighbouring yellow heads extending
    // beyond the central support. Never enlarge the detector's silhouette.
    if(kind==='J041'||kind==='J036'||kind==='J033'){
     let outside=0
     for(let j=0;j<weights.length;j++){
      const x=j%stride,y=j/stride|0
      if(labels[(y>>1)*w+(x>>1)])continue
      const rr=(x-2*cx)**2+(y-2*cy)**2
      if(rr>3.24*limit**2)continue
      if(plausible(kind,rgb[j*3],rgb[j*3+1],rgb[j*3+2]))outside++
     }
     if(outside>kept*(kind==='J041'?.17:.5))return {...o,weights,unsupported:true}
    }
    const sparse=kept<Math.max(1100,n*.34)||filled<9||Math.hypot(ax,ay)>.28*limit*kept
    if(sparse||kind==='J041'&&(largest<.72*kept||kept<.62*n||filled<11))
     return {...o,weights,unsupported:true}
    if(kind==='A32'||kind==='F48'||kind==='A26'){
     const radius=limit*(kind==='A32'?.74:kind==='F48'?.39:.2)
     let sx=0,sy=0,visibleDisk=0
     for(let j=0;j<weights.length;j++){
      const x=j%stride,y=j/stride|0
      if(Math.hypot(x-2*cx,y-2*cy)>radius)continue
      const r=rgb[3*j],g=rgb[3*j+1],b=rgb[3*j+2]
      const ok=kind==='A32'?r>103&&g>63&&g>b+30&&r>=g-7:
       kind==='F48'?g>60&&g>b+14&&g>r*.76:Math.max(r,g,b)>58
      if(ok){
       visibleDisk++
       if(labels[(y>>1)*w+(x>>1)]){weights[j]=1;core++;sx+=x;sy+=y}
      }
     }
     if(kind!=='A26'){
      if(core<n*(kind==='A32'?.05:.008)||core<.75*visibleDisk)return {...o,weights,unsupported:true}
      o={...o,anchor:true,cx:sx/(2*core),cy:sy/(2*core)}
     }
    }
   }
   // A mass of colour spanning three frame edges is a poor single target.
   const crowded=[1,2,4,8].filter(bit=>bit&edges).length>=3||
    kind==='G09'&&(largest<.68*kept||kept>.38*weights.length)
   // A small head can straddle two neighbouring disks. Withhold when
   // the inferred disk centre has little support from visible dark pixels.
   if(kind==='D18'&&o.anchor&&limit<.25*stride){
    const radius=.2*limit
    let total=0,dark=0
    for(let y=Math.max(0,Math.floor(2*cy-radius));y<=Math.min(2*h-1,2*cy+radius);y++){
     for(let x=Math.max(0,Math.floor(2*cx-radius));x<=Math.min(stride-1,2*cx+radius);x++){
      if((x-2*cx)**2+(y-2*cy)**2>radius**2)continue
      const j=3*(y*stride+x),r=rgb[j],g=rgb[j+1],b=rgb[j+2]
      total++
      if(r>g&&r>b&&((g<.61*r&&g<100)||r<126&&g<93))dark++
     }
    }
    if(!total||dark<.4*total)return {...o,weights,unsupported:true}
   }
   // Avoid projecting a single fragment of a pale Geranium petal.
   const weak=kind==='J006'&&kept<.035*weights.length||kind==='G05'&&bright<.085*kept||kind==='F07'&&kept<210
   return {...o,weights,unsupported:crowded||weak||kept<Math.max(42,n*(kind==='E54'?.25:.12))}
  }
  if(!['K','U','sun'].includes(kind))return o
  const next=new Uint8Array(labels),weights=new Uint8Array(4*w*h)
  let count=0,hit=0,n=0
  for(let i=0;i<w*h;i++)if(labels[i]){
   n++
   if(labels[i]!==1)continue
   count++
   const j=2*(i%w)+4*w*(i/w|0)
   let pixels=0
   for(const t of [j,j+1,j+2*w,j+2*w+1]){
    const p=3*t
    if(yellow(rgb[p],rgb[p+1],rgb[p+2],kind)){weights[t]=1;pixels++}
   }
   if(pixels>=2)hit++
   else next[i]=0
  }
  if(hit<Math.max(30,.28*count))return {...o,unsupported:true}
  const R=Math.sqrt(n/Math.PI)
  // Dark disk pixels connected to the organ are not petals. Keep only the
  // component near the original centre. Never add exterior area to the mask.
  if(kind==='sun'){
   const queue=[]
   for(let i=0;i<next.length;i++)if(next[i]===2)queue.push(i)
   for(let j=0;j<queue.length;j++){
    const p=queue[j],x=p%w
    for(const i of [p-w,p+w,x?p-1:-1,x<w-1?p+1:-1]){
     if(labels[i]&&!next[i]&&Math.hypot(i%w-cx,(i/w|0)-cy)<.68*R){
      next[i]=2;queue.push(i)
     }
    }
   }
  }
  let sx=0,sy=0,area=0
  for(let i=0;i<next.length;i++)if(next[i]){sx+=i%w;sy+=i/w|0;area++}
  const x=sx/area,y=sy/area
  const adjust=!o.anchor&&Math.hypot(x-cx,y-cy)<.32*R&&next[Math.round(y)*w+Math.round(x)]
  return {...o,labels:next,weights,cx:adjust?x:cx,cy:adjust?y:cy}
 }
 // Limit offsets to a central, sufficiently large, coherent organ. A loose
 // fragment on a petal must never shift the origin towards a second bloom.
 function central(labels,w,h,x,y,n,R){
  const seen=new Uint8Array(w*h),queue=new Int32Array(w*h)
  let best=null,score=0
  for(let i=0;i<labels.length;i++){
   if(seen[i]||labels[i]!==2)continue
   queue[0]=i;seen[i]=1
   let size=1,sx=0,sy=0
   for(let j=0;j<size;j++){
    const p=queue[j],a=p%w;sx+=a;sy+=(p/w)|0
    for(const z of [p-w,p+w,a?p-1:-1,a<w-1?p+1:-1]){
     if(labels[z]===2&&!seen[z]){seen[z]=1;queue[size++]=z}
    }
   }
   const u=sx/size,v=sy/size,d=Math.hypot(u-x,v-y)/R
   const quality=size/(1+12*d*d)
   if(size>=Math.max(6,n*.008)&&size<n*.58&&d<.49&&quality>score&&
      labels[Math.round(v)*w+Math.round(u)]===2){
    best={x:u,y:v,indices:queue.slice(0,size),size};score=quality
   }
  }
  return best
 }
 function smooth(a,r){
  const out=new Float32Array(a.length)
  for(let i=0;i<a.length;i++){
   let sum=0
   for(let j=-r;j<=r;j++)sum+=a[(i+j+a.length)%a.length]*(r+1-Math.abs(j))
   out[i]=sum/((r+1)*(r+1))
  }
  return out
 }
 // Fill angular gaps by circular interpolation before smoothing. A single
 // empty direction on a small mask must not turn into a dark or bright spoke.
 function contour(a,r,outer){
  const N=a.length,start=a.findIndex(x=>x>0)
  if(start<0)return a
  let prev=start
  for(let i=start+1;i<=start+N;i++)if(a[i%N]){
   for(let j=prev+1;j<i;j++)a[j%N]=a[prev%N]+(a[i%N]-a[prev%N])*(j-prev)/(i-prev)
   prev=i
  }
  const med=a.map((v,i)=>{
   const l=a[(i+N-1)%N],u=a[(i+1)%N]
   return Math.max(Math.min(l,u),Math.min(v,Math.max(l,u)))
  })
  const base=smooth(med,r)
  if(!outer)return base
  // Let petal shoulders share some length with their tips; retain the valleys.
  const crown=base.map((v,i)=>{
   let hi=v
   for(let j=1;j<=r*2;j++)hi=Math.max(hi,base[(i+j)%N],base[(i+N-j)%N])
   return v+.42*Math.min(hi-v,.45*v)
  })
  return smooth(crown,1)
 }
 function map({labels,w,h,cx,cy,anchor=false},kind){
  const count=w*h,ligule=kind==='sun',petals=ligule||kind==='K'||kind==='U'
  let n=0,xx=0,xy=0,yy=0
  for(let i=0;i<count;i++)if(labels[i]){
   const u=i%w-cx,v=(i/w|0)-cy
   n++;xx+=u*u;xy+=u*v;yy+=v*v
  }
  if(n<20||!Number.isFinite(cx+cy))throw Error('Insufficient floral geometry')
  const R=Math.sqrt(n/Math.PI),core=central(labels,w,h,cx,cy,n,R)
  let x=cx,y=cy
  if(core&&!anchor){
   const confidence=clamp(core.size/(.04*n),.25,1)*clamp((.49-Math.hypot(core.x-cx,core.y-cy)/R)/.18,0,1)
   const u=cx+(core.x-cx)*confidence,v=cy+(core.y-cy)*confidence
   if(labels[Math.round(v)*w+Math.round(u)]){x=u;y=v}
  }
  // Symmetric whitening compensates for apparent foreshortening in the
  // image plane. It does not recover a physical tilt angle or depth.
  const spread=Math.hypot(xx-yy,2*xy),ratio=clamp(Math.sqrt((xx+yy+spread)/Math.max(1,xx+yy-spread)),1,2.5)
  const phi=.5*Math.atan2(2*xy,xx-yy),c=Math.cos(phi),s=Math.sin(phi),f=Math.sqrt(ratio)
  const a=c*c/f+s*s*f,b=c*s*(1/f-f),d=s*s/f+c*c*f
  const N=R<31?180:360,r=N===180?3:5
  const edge=new Float32Array(N),root=new Float32Array(N),dist=new Float32Array(count),angles=new Float32Array(count)
  const alpha=new Uint8Array(count),radius=new Float32Array(count)
  const source=core&&ligule?new Uint8Array(count):null
  if(source)for(const i of core.indices)source[i]=1
  for(let i=0;i<count;i++)if(labels[i]){
   const X=i%w-x,Y=(i/w|0)-y,u=a*X+b*Y,v=b*X+d*Y
   const angle=(Math.atan2(v,u)/tau+1)*N%N,k=Math.round(angle)%N
   angles[i]=angle
   const z=Math.sqrt(u*u+v*v);dist[i]=z
   edge[k]=Math.max(edge[k],z+.5)
   if(source&&source[i])root[k]=Math.max(root[k],z+.5)
  }
  const outside=contour(edge,r,true),inside=contour(root,r,false)
  const at=(arr,t)=>{const k=Math.floor(t)%N;return arr[k]+(arr[(k+1)%N]-arr[k])*(t-Math.floor(t))}
  const measured=ligule&&core&&core.size/n>.018
  for(let i=0;i<count;i++){
   if(!labels[i]||(petals||kind==="D18")&&labels[i]===2)continue
   const t=angles[i],end=Math.max(1,at(outside,t))
   // Only the sunflower data use the base of the ligule as origin.
   let start=0
   if(ligule){
    start=measured?clamp(at(inside,t),.10*end,.85*end):end*.32
    if(dist[i]<start)continue
   }
   radius[i]=clamp((dist[i]-start)/Math.max(1,end-start),0,1)
   // Upright single flower. Move the dark zone toward the upper spot
   // or lower lip in image coordinates, keeping the observed silhouette.
   if(kind==='D04'||kind==='D11'){
    const t=radius[i],theta=Math.atan2((i/w|0)-y,i%w-x)
    const vertical=kind==='D04'?-.46:.48
    radius[i]=clamp(Math.hypot(t*Math.cos(theta),.82*(t*Math.sin(theta)-vertical)),0,1)
   }
   // Henbit has a relatively bright tube beneath the darker open lip.
   if(kind==='G02')radius[i]=clamp(.5+((i/w|0)-y)/Math.max(1,R*1.6),0,1)
   alpha[i]=255
  }
  // The reference profiles describe petals. Exclude the central disk or
  // reproductive organs from the colour transformation, not the radial fit.
  const guard={D18:.20,J018:.185}[kind]
  if(guard){
   for(let i=0;i<count;i++)if(alpha[i]&&Math.hypot(i%w-x,(i/w|0)-y)<guard*R)alpha[i]=0
  }
  // Inward feathering. Never create a new foreground pixel or fill a hole.
  const hard=alpha.slice()
  for(let i=0;i<count;i++)if(hard[i]){
   const j=i%w
   const touches=(j===0||!hard[i-1])+(j===w-1||!hard[i+1])+(!hard[i-w])+(!hard[i+w])
   if(touches)alpha[i]=touches>1?83:145
   else if(!hard[i-w-1]||!hard[i-w+1]||!hard[i+w-1]||!hard[i+w+1])alpha[i]=212
  }
  return {radius,alpha,x,y,ratio,core:!!core,measured:!!measured}
 }
 function lookup(curve,t){
  const u=clamp(t,0,1)*(curve.length-1),j=Math.min(curve.length-2,Math.floor(u))
  return curve[j]+(curve[j+1]-curve[j])*(u-j)
 }
 // Inward feathering on the final raster. The original support and
 // transparent holes are hard constraints, even on one-pixel structures.
 function soften(data,w,h,step,offset,reach){
  const alpha=new Uint8Array(w*h)
  for(let j=0;j<alpha.length;j++)alpha[j]=data[step*j+offset]
  for(let y=0;y<h;y++){
   for(let x=0,i=y*w;x<w;x++,i++){
    const a=alpha[i]
    if(!a)continue
    const l=x>=reach?alpha[i-reach]:a,r=x+reach<w?alpha[i+reach]:a
    const t=y>=reach?alpha[i-w*reach]:a,b=y+reach<h?alpha[i+w*reach]:a
    if(l>=a&&r>=a&&t>=a&&b>=a)continue
    // Keep the texture of thin petals. Never borrow brighter UV values.
    data[step*i+offset]=Math.min(a,Math.round((4*a+l+r+t+b)/8))
   }
  }
 }
 return {soften,refine,yellow,map,lookup,enclosed,compact}
})()
if(typeof module!=='undefined')module.exports=projection92
// The new segmenter gives foreground only. Approximate the protected
// centre from the equivalent radius, then use visible colour refinement.
function protect98(o,k){
 if(!['K','U','sun'].includes(k)||o.labels.includes(2))return o
 const {cx,cy,w,labels}=o,next=labels.slice()
 const radius=Math.sqrt(labels.reduce((s,v)=>s+!!v,0)/Math.PI)*(k==='sun'?.32:.13)
 for(let i=0;i<labels.length;i++)if(labels[i]&&Math.hypot(i%w-cx,(i/w|0)-cy)<radius)next[i]=2
 return {...o,labels:next}
}
