// Colour models for Flower UV Atlas. See expand/v22 and expand/v23 for validation and sources.
// No RGB-to-reflectance inversion. RGB and the UV drawing are band surrogates.
const blueTit=(()=>{
 const clamp=(x,lo=0,hi=1)=>Math.min(hi,Math.max(lo,x))
 const lin=Array.from({length:256},(_,v)=>{const t=v/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4})
 const encode=x=>Math.round(255*clamp(x<=.0031308?12.92*x:1.055*x**(1/2.4)-.055))
 function screen(L,a,b,d,i){
  // Gamut compression on a ray of constant OKLab hue.
  let lo=0,hi=1,t=1,R=L**3,G=R,B=R
  for(let attempt=0;attempt<8;attempt++){
   const l=(L+t*(.3963377774*a+.2158037573*b))**3
   const m=(L-t*(.1055613458*a+.0638541728*b))**3
   const s=(L-t*(.0894841775*a+1.291485548*b))**3
   const r=4.0767416621*l-3.3077115913*m+.2309699292*s
   const g=-1.2684380046*l+2.6097574011*m-.3413193965*s
   const z=-.0041960863*l-.7034186147*m+1.707614701*s
   if(Math.min(r,g,z)>=0&&Math.max(r,g,z)<=1){
    R=r;G=g;B=z;lo=t;if(t===1)break
   }else hi=t
   t=(lo+hi)/2
  }
  d[i]=encode(R);d[i+1]=encode(G);d[i+2]=encode(B)
 }
 // Govardovskii et al. A1 template. Parameters of the blue tit model
 // in Stavenga & Wilts (2014), section 2b. Eye media are approximated.
 function sensitivities(cutoff=315){
  return [[372,0,0],[449,.106,425],[502,.068,524],[563,.059,592]].map(([peak,b,l0])=>{
   const pigment=Array.from({length:401},(_,i)=>{
    const x=peak/(300+i),a=.8795+.0459*Math.exp(-((peak-300)**2)/11940)
    const alpha=1/(Math.exp(69.7*(a-x))+Math.exp(28*(.922-x))+Math.exp(-14.9*(1.104-x))+.674)
    return alpha+.26*Math.exp(-(((300+i-189-.315*peak)/(.195*peak-40.5))**2))
   })
   const max=Math.max(...pigment)
   return pigment.map((v,i)=>{
    const nm=i+300,T=b?Math.exp(-Math.exp(-b*(nm-l0))):1
    return T*(1-Math.exp(-.56*v/max))/(1+Math.exp((cutoff-nm)/4))
   })
  })
 }
 function matrix(cutoff=315,boundary=400){
  return sensitivities(cutoff).map(curve=>{
   const v=[0,0,0,0]
   curve.forEach((x,i)=>{const nm=i+300;v[nm<boundary?0:nm<500?1:nm<580?2:3]+=x})
   const sum=v.reduce((a,b)=>a+b)
   return v.map(x=>x/sum)
  })
 }
 // White-normalized catches under equal photon illumination. As in v0.22,
 // these four inputs are proxies. No inversion of camera spectral sensitivity.
 const M=matrix(),band=lin.map(c=>.025+.95*c)
 function logQ(row,u,b,g,r){
  return Math.log(row[0]*u+row[1]*b+row[2]*g+row[3]*r)
 }
 // Fused version of the weighted log contrasts with weights U:S:M:L = 1:2:2:3.
 // Write straight sRGB (no alpha) without per-pixel array allocations.
 function pixel(dst,j,src,i,absorption){
  const u=.035+.83*(1-absorption/255),b=band[src[i+2]],g=band[src[i+1]],r=band[src[i]]
  const U=logQ(M[0],u,b,g,r),S=logQ(M[1],u,b,g,r)
  const m=logQ(M[2],u,b,g,r),l=logQ(M[3],u,b,g,r)
  const lm=(2*m+3*l)/5,vis=(2*S+5*lm)/7
  screen(.65+.26*Math.tanh((U-vis)*Math.sqrt(7/8)/2),
   .20*Math.tanh((l-m)*Math.sqrt(6/5)/2),.18*Math.tanh((lm-S)*Math.sqrt(10/7)/2),dst,j)
 }
 function plate(active,size,im){
  const {support,mask,original}=active,d=im.data,v=original.data
  const soft=support.slice()
  projection92.soften(soft,size,size,1,0,2)
  projection92.soften(soft,size,size,1,0,1)
  d.set(v)
  for(let p=0;p<soft.length;p++)if(soft[p]){
   const i=4*p,a=soft[p]/255
   pixel(d,i,v,i,mask[i])
   if(a<1)for(let k=0;k<3;k++)d[i+k]=v[i+k]+a*(d[i+k]-v[i+k])
  }
  return im
 }
 return {pixel,plate,sensitivities,matrix}
})()
