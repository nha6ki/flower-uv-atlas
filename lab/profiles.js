const flora=evidence
function profile98(k,id){
 const p=flora[k],sample=p.examples.find(z=>z.id===id)||p.examples[0]
 // In the red tulip reference a bright band surrounds a dark centre.
 if(sample.inner!=null)return Float32Array.from({length:101},(_,i)=>
  Math.min(1,Math.max(0,.5+16*Math.max(sample.inner-i/100,i/100-sample.ratio))))
 if(sample.ratio===0)return new Float32Array(101)
 return Float32Array.from({length:101},(_,i)=>sample.ratio===1?1:Math.min(1,Math.max(0,.5+(sample.ratio-i/100)*16)))
}
// Short viewing notes. The complete source caveats remain in the atlas sources.
function caption98(k){
 return {
  sun:'野生のヒマワリ3個体で、花びらの模様を比べてみましょう。',
  K:'花びらの付け根に暗い部分が集まり、花の中心を囲みます。',
  D18:'外側の黄色い花びらは、先端よりも付け根で紫外線をよく吸収します。',
  J006:'花の中心に集まるおしべやめしべは、花びらよりも暗く写ります。',
  J033:'花びらの付け根から先端にかけて、暗い部分が明るく変わる位置に注目してください。',
  J042:'中央に集まる小さな花は、外側の花びらよりも紫外線をよく吸収します。',
  A32:'白い花びらに囲まれた黄色い中心が、紫外線で見ると暗く写ります。',
  A26:'切れ込みのある花びらと比べると、中心の暗い部分が際立ちます。',
  J015:'花びらよりも、おしべやめしべの集まる部分が紫外線をよく吸収します。',
  J035:'細い花びらの付け根は、先端よりも紫外線をよく吸収します。',
  J010:'中心のおしべやめしべは、周りの花びらよりも紫外線をよく吸収します。',
  J018:'ラッパのように開いた花の奥は暗く、縁に近づくにつれて明るくなります。'
 }[k]
}
function links98(k){
 const p=flora[k]
 return p.measured?p.examples.map(z=>[z.url,z.label+'　'+z.author]):p.references
}

// BEGIN V21
const templates21={
 "sun": {
  "type": "length"
 },
 "J018": {
  "type": "photo",
  "grid": [
   [
    7,
    7
   ],
   [
    5,
    5
   ],
   [
    37,
    37
   ],
   [
    85,
    85
   ],
   [
    79,
    79
   ],
   [
    95,
    95
   ]
  ]
 },
 "D18": {
  "type": "photo",
  "grid": [
   [
    6,
    5
   ],
   [
    6,
    7
   ],
   [
    33,
    34
   ],
   [
    72,
    65
   ],
   [
    90,
    85
   ],
   [
    96,
    91
   ]
  ]
 },
 "J035": {
  "type": "photo",
  "grid": [
   [
    5,
    5
   ],
   [
    14,
    16
   ],
   [
    44,
    53
   ],
   [
    74,
    70
   ],
   [
    92,
    89
   ],
   [
    96,
    95
   ]
  ]
 },
 "J006": {
  "type": "photo",
  "grid": [
   [
    5,
    8
   ],
   [
    13,
    25
   ],
   [
    66,
    68
   ],
   [
    87,
    80
   ],
   [
    95,
    89
   ],
   [
    96,
    93
   ]
  ]
 },
 "J015": {
  "type": "photo",
  "grid": [
   [
    5,
    8
   ],
   [
    15,
    12
   ],
   [
    57,
    53
   ],
   [
    90,
    89
   ],
   [
    95,
    96
   ],
   [
    93,
    93
   ]
  ]
 },
 "J010": {
  "type": "photo",
  "grid": [
   [
    7,
    5
   ],
   [
    21,
    28
   ],
   [
    54,
    63
   ],
   [
    79,
    88
   ],
   [
    91,
    96
   ],
   [
    89,
    89
   ]
  ]
 },
 "J042": {
  "type": "photo",
  "grid": [
   [
    5,
    6
   ],
   [
    5,
    5
   ],
   [
    23,
    23
   ],
   [
    89,
    82
   ],
   [
    96,
    92
   ],
   [
    79,
    77
   ]
  ]
 },
 "K": {
  "type": "photo",
  "grid": [
   [
    5,
    6
   ],
   [
    14,
    19
   ],
   [
    54,
    55
   ],
   [
    86,
    83
   ],
   [
    96,
    93
   ],
   [
    94,
    92
   ]
  ]
 },
 "J033": {
  "type": "photo",
  "grid": [
   [
    5,
    5
   ],
   [
    23,
    24
   ],
   [
    69,
    70
   ],
   [
    94,
    96
   ],
   [
    95,
    94
   ],
   [
    89,
    86
   ]
  ]
 },
 "A32": {
  "type": "photo",
  "grid": [
   [
    7,
    5
   ],
   [
    22,
    25
   ],
   [
    49,
    43
   ],
   [
    87,
    84
   ],
   [
    96,
    94
   ],
   [
    82,
    88
   ]
  ]
 },
 "A26": {
  "type": "photo",
  "grid": [
   [
    6,
    5
   ],
   [
    36,
    43
   ],
   [
    79,
    96
   ],
   [
    63,
    79
   ],
   [
    83,
    89
   ],
   [
    94,
    93
   ]
  ]
 }
}
// END V21
// The returned value is relative display brightness, never reflectance.
function brightness21(row,r,side,curve){
 if(row.type==='even')return .86
 if(row.type==='length')return 1-projection92.lookup(curve,r)
 if(row.type==='diagram'){
  const d=row.inner==null?r-row.half:Math.min(r-row.inner,row.half-r)
  // Wide transition where only approximate zone boundaries are documented.
  return .90/(1+Math.exp(-d/.083))
 }
 const t=Math.min(5,Math.max(0,(r-.05)/.18)),j=Math.min(4,t|0)
 const a=row.grid[j],b=row.grid[j+1]
 return ((a[0]+side*(a[1]-a[0]))*(1-(t-j))+(b[0]+side*(b[1]-b[0]))*(t-j))*.01
}
// Distance to exposed margins as a proxy for transverse position. Includes
// protected holes, so it is not a segmentation of individual overlapping petals.
function texture21(k,field,curve,w,h=w){
 const {alpha,radius}=field,n=alpha.length,row=templates21[k],out=new Uint8Array(n)
 if(w*h!==n)throw Error('Invalid UV surface dimensions')
 const sampled=row.type==='photo',d=sampled?new Float32Array(n):null
 const bins=new Float32Array(25)
 if(sampled){
  for(let i=0;i<n;i++)if(alpha[i]){
   d[i]=i<w||i%w===0?1:Math.min(d[i-w]+1,d[i-1]+1,d[i-w-1]+1.414)
  }
  for(let i=n-1;i>=0;i--)if(alpha[i]){
   d[i]=i>=n-w||i%w===w-1?1:Math.min(d[i],d[i+w]+1,d[i+1]+1,d[i+w+1]+1.414)
   const bin=Math.round(radius[i]*24)
   bins[bin]=Math.max(bins[bin],d[i])
  }
 }
 for(let i=0;i<n;i++)if(alpha[i]){
  let r=radius[i],side=0
  if(sampled){
   const u=r*24,j=Math.min(23,u|0)
   side=Math.max(0,1-d[i]/Math.max(2,bins[j]+(u-j)*(bins[j+1]-bins[j])))
   // Registered plate coordinates in atlas-field.js are encoded around
   // the legacy half-height. Restore the physical drawing scale first.
   if(field.width){
    if(k==='K')r=((r-.49)*206+39)/82
    if(k==='J042')r=((r-.34)*120+32)/76
    if(k==='D04')r=((r-.25)*230+20)/32
   }else if(k==='D04')r=r/.45
   if(k==='J033')r=(r-.15)/.85 // isolated petal, approximate insertion point
  }
  out[i]=Math.round(255*(1-brightness21(row,r,side,curve)))
 }
 return out
}
