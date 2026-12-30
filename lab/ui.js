// Controls shared by the atlas and the offline camera.
const atlasUI=(()=>{
 const el=id=>document.getElementById(id)
 const camera=document.body.classList.contains('camera')
 const root=camera?'../':''
 const paths={
  info:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 11v6M12 7v.5',
  shield:'M12 2 4 5v6q0 7 8 11 8-4 8-11V5zM8 12l3 3 5-6',
  book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  camera:'M2 9q0-2 2-2h3l2-3h6l2 3h3q2 0 2 2v9q0 2-2 2H4q-2 0-2-2Z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  close:'M5 5l14 14M5 19 19 5',
  handle:'M9 8l-4 4 4 4M15 8l4 4-4 4',
  visible:'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0',
  split:'M12 2v20M8 5H4v14h4m8-14h4v14h-4',
  uv:'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M4 12h16M6 8h12M6 16h12',
  pair:'M3 5h7v14H3ZM14 5h7v14h-7Z'
 }
 const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>'
 const pages=[['book','図鑑','./'],['camera','写真・カメラ','lab/camera.html']]
 const current=camera?'camera':'book'
 el('bar').innerHTML='<a class="brand" href="'+root+'./"><img src="'+root+'mark.svg" alt="" width="42" height="42">花のUV模様図鑑<span lang="en">Flower UV Atlas</span></a>'+
 '<nav aria-label="メイン">'+pages.map(([key,title,path])=>'<a id="nav-'+key+'" href="'+root+path+'" '+(key===current?'aria-current="page"':'')+'>'+icon(key)+title+'</a>').join('')+'</nav>'
 const story=el('uvStory')
 story.innerHTML=`<div class="top"><h2 id="uvStoryTitle">UV模様の推定と限界</h2><button class="close" aria-label="閉じる" autofocus>${icon('close')}</button></div>
 <div class="instructions">
  <section><h3>${icon('visible')}花のUV模様とは</h3>
   <p>花びらの付け根は紫外線（UV）を吸収し、先端は反射することがあります。こうした反射の違いが、人の目には見えない「UV模様」をつくります。</p>
   <p>普通のカメラではUVの反射を測れません。そこで、同じ種類の花の研究データや、反射したUVを捉えた写真（反射UV写真）から模様を推定し、花の形に合わせて重ねます。</p>
  </section>
  <section id="flowerMethod" hidden>
   <h3>${icon('uv')}<span id="methodTitle"></span></h3>
   <p id="sourceNote"></p>
   <p id="supplement" hidden></p>
  </section>
  <section><h3>${icon('info')}表示の限界</h3>
   <p>同じ種類でも、模様の形や広がりには個体差があります。写真・カメラでは、花の種類を取り違えたり、模様の位置がずれたりすることもあります。</p>
   <p>UVを感じる小鳥、アオガラの目の働きをもとに、模様の違いを人にも見える色で表しています。鳥が実際にどんな色を感じるかは分かりません。</p>
  </section>
  <details id="modelDetails">
   <summary>色覚の計算方法と参考文献</summary>
   <p>アオガラの目には、色を見分ける細胞（錐体）が4種類あります。そのうち1種類はUVに敏感です。</p>
   <ol>
    <li>写真の赤・緑・青（RGB）と推定したUVの値から、4つの波長帯の光の強さを近似します。</li>
    <li>光の波長ごとに、錐体の感度と油滴（光のフィルター）の透過率を考慮して、各錐体の反応を計算します。</li>
    <li>UVに敏感な錐体とほかの3種類との反応の差を明るさで、3種類の間の差を色合いで表します。背景には元の画像を使います。</li>
   </ol>
   <h3>参考文献</h3>
   <ul>
    <li><a href="https://doi.org/10.1007/s003590050437" target="_blank" rel="noreferrer">Hart ほか（2000）</a></li>
    <li><a href="https://doi.org/10.1098/rstb.2013.0041" target="_blank" rel="noreferrer">Stavenga &amp; Wilts（2014）</a></li>
    <li><a href="https://doi.org/10.1098/rspb.1998.0302" target="_blank" rel="noreferrer">Vorobyev &amp; Osorio（1998）</a></li>
    <li><a href="https://doi.org/10.1016/j.cobeha.2019.05.003" target="_blank" rel="noreferrer">鳥の色覚に関する総説</a></li>
   </ul>
  </details>
 </div>`
 const model=el('modelDetails')
 model.ontoggle=()=>{
  if(model.open&&story.open)model.scrollIntoView({block:'start'})
 }
 for(const button of document.querySelectorAll('.uvRead')){
  button.onclick=()=>{
   model.open=false
   story.showModal()
   story.scrollTop=0
  }
 }
 document.querySelector('nav [aria-current]').onclick=e=>{e.preventDefault();window.scrollTo(0,0)}
 el('modes').innerHTML=['visible','uv','split','pair'].map((k,i)=>'<button data-'+(camera?'mode':'view')+'="'+k+'">'+icon(k)+['人の色覚','鳥の色覚','左右比較','並べる'][i]+'</button>').join('')
 el(camera?'divider':'line').firstElementChild.innerHTML=icon('handle')
 // Keep the same self-contained notice on both pages, including the offline camera.
 const rights=el('rights')
 rights.innerHTML=`<div class="top"><h2 id="rightsTitle">利用条件・クレジット</h2>
  <button class="close" aria-label="閉じる" autofocus>${icon('close')}</button></div>
  <div class="termsBody">
   <section><h3>写真とカメラのプライバシー</h3>
    <p>選んだ写真やカメラ映像は端末内で処理し、外部に送信しません。画面を離れるとカメラは止まります。</p>
   </section>
   <section><h3>図鑑の写真を共有するとき</h3>
    <p>掲載写真のライセンスは <a href="https://creativecommons.org/licenses/by/4.0/deed.ja" target="_blank" rel="noreferrer">CC BY 4.0</a> です。各花の「出典」から撮影者名、元の写真とライセンスへのリンクを添えてください。加工した場合は変更内容も記載してください。</p>
    <p>図鑑では写真を切り抜いて縮小し、「鳥の色覚」では花を疑似色に変換しています。外部の論文や写真には各掲載元の利用条件が適用されます。</p>
   </section>
   <section id="attribution"><h3>資料・モデルのクレジット</h3>
    <p>花の識別には <a href="https://huggingface.co/PlantNet/mobilenetv4-conv-s-plantclef2024" target="_blank" rel="noreferrer">Pl@ntNet MobileNetV4 Conv-S</a>（Apache 2.0）を調整して使っています。</p>
    <a class="creditFile" href="${camera?'./':'lab/'}CREDITS.txt" download="Flower-UV-Credits.txt">クレジット一覧を保存（TXT）</a>
   </section>
  </div>`
 function openTerms(){
  if(!rights.open)rights.showModal()
  rights.scrollTop=0
 }
 el('terms').onclick=openTerms
 const keys=Object.keys(automaticFlowers)
 const trigger=el(camera?'guide':'flowerList')
 const listTitle=camera?'花を選ぶ':'花の一覧'
 trigger.innerHTML=icon('grid')+(camera?'<span>'+listTitle+'</span>':'')
 trigger.setAttribute('aria-label',listTitle)
 trigger.title=listTitle
 const dialog=el('catalog')
 dialog.innerHTML='<div class="top"><h2 id="catalogTitle">'+listTitle+'</h2><span class="listOrder">全'+keys.length+'種・五十音順</span><button class="close" aria-label="一覧を閉じる" autofocus>'+icon('close')+'</button></div>'+
 '<div id="flowerGrid"><div id="tiles" role="group" aria-label="花の一覧"></div></div>'
 const sorted=[...keys].sort((a,b)=>atlasIndex[a][0].localeCompare(atlasIndex[b][0],'ja'))
 const tiles=el('tiles'),strip=el('choices')
 function displayName(target,name){
  const parts={
   'シロバナタンポポ':['シロバナ','タンポポ'],
   'オオイヌノフグリ':['オオイヌ','ノフグリ'],
   'ヒルザキツキミソウ':['ヒルザキ','ツキミソウ'],
   'ヤノネボンテンカ':['ヤノネ','ボンテンカ'],
   'リュウキュウアサガオ':['リュウキュウ','アサガオ'],
   'セイヨウカラシナ':['セイヨウ','カラシナ'],
   'シロバナマンテマ':['シロバナ','マンテマ']
  }[name]
  target.classList.toggle('longName',name.length>=(target.id==='name'?7:8))
  if(!parts){target.textContent=name;return}
  target.replaceChildren(...parts.map(text=>{
   const span=document.createElement('span')
   span.className='word';span.textContent=text
   return span
  }))
 }
 let pick
 function tile(k,full){
  const [name]=atlasIndex[k]
  const b=document.createElement('button'),thumb=document.createElement('span'),img=new Image()
  b.dataset.kind=k;thumb.className='thumb';thumb.setAttribute('aria-hidden','true');img.alt=''
  img.width=img.height=320;img.decoding='async'
  img.onerror=()=>img.hidden=true
  img.src=root+'photos/'+k+'-thumb.jpg'
  thumb.append(img)
  b.append(thumb)
  b.setAttribute('aria-label',name+'、'+automaticFlowers[k])
  if(full){
   const title=document.createElement('span');displayName(title,name)
   b.append(title)
   b.title=automaticFlowers[k]
  }else{
   const label=document.createElement('span')
   label.className='flowerName'
   displayName(label,name)
   b.append(label)
  }
  b.onclick=()=>{
   if(full)dialog.close()
   pick(k)
   if(strip&&(full||!b.matches(':focus-visible'))&&el('photo').getBoundingClientRect().top<0){
    el('main').scrollIntoView({block:'start'})
    if(!full&&document.activeElement===b&&!b.matches(':focus-visible'))el('main').focus({preventScroll:true})
   }
   if(full&&camera&&el('frame').getBoundingClientRect().top<0)el('mount').scrollIntoView({block:'start'})
  }
  return b
 }
 function showMethod(k){
  const section=el('flowerMethod'),title=el('methodTitle')
  const note=el('sourceNote'),extra=el('supplement')
  const x=evidence[k]
  section.hidden=!x
  title.textContent=x?x.name+'のUV模様の推定方法':''
  note.textContent=''
  extra.textContent=''
  if(!x){extra.hidden=true;return}
  if(k==='sun'){
   note.textContent='野生のヒマワリ3個体の測定値を使いました。例えば48.8％なら、花びらに見える部分（舌状花）の付け根からほぼ半分までがUVを吸収します。'
   extra.textContent='数値は長さの割合で、面積の割合やUVの反射率とは異なります。中央に集まる筒状花の大きさは仮定しています。'
  }else{
   const axis=k==='J033'?'花びらの付け根から先端':'花の中心から外側'
   const fit=k==='J018'
    ?'花の中心から10方向にそれぞれ6か所の明るさを読み取りました。中心からの位置ごとに、10方向の中央値を使いました。'
    :axis+'に向かう線を引き、その線上と左右の計3列で、6か所ずつ明るさを読み取りました。'
   note.textContent='別の個体の反射UV写真で、'+fit+'写真内の明暗は比較できますが、UVの反射率は分かりません。'
   if(['J018','D18','K','J033','A32','A26'].includes(k))extra.textContent=x.note
  }
  extra.hidden=!extra.textContent
 }
 function mark(k){
  showMethod(k)
  if(camera){
   const href=root+(keys.includes(k)?'#'+k:'')
   for(const link of document.querySelectorAll('.brand,#nav-book,#more'))link.href=href
   el('more').setAttribute('aria-label', (keys.includes(k)?atlasIndex[k][0]+'を':'')+'図鑑で見る（新しいタブ）')
  }
  if(strip){
   const order=[...strip.children].findIndex(b=>b.dataset.kind===k)+1
   el('position').textContent=order+' / '+keys.length
  }
  for(const group of [tiles,strip])if(group)for(const b of group.children){
   const yes=b.dataset.kind===k
   b.setAttribute('aria-pressed',yes)
   if(group===strip)b.tabIndex=yes?0:-1
  }
 }
 function open(){
  dialog.showModal()
  const selected=tiles.querySelector('[aria-pressed=true]')
  const list=el('flowerGrid')
  list.scrollTop=0
  if(selected&&selected.offsetTop+selected.offsetHeight>list.clientHeight)
   list.scrollTop=Math.max(0,selected.offsetTop-(list.clientHeight-selected.offsetHeight)/2)
 }
 function mount(callback){
  pick=callback
  for(const k of sorted)tiles.append(tile(k,true))
  if(strip){
   for(const k of sorted)strip.append(tile(k,false))
   strip.onkeydown=e=>{
    const i=[...strip.children].indexOf(e.target),n=strip.children.length
    const cols=getComputedStyle(strip.parentElement).gridTemplateColumns.split(' ').length
    const j={ArrowLeft:(i+n-1)%n,ArrowRight:(i+1)%n,
     ArrowUp:i>=cols?i-cols:i,ArrowDown:i+cols<n?i+cols:i,Home:0,End:n-1}[e.key]
    if(j===undefined||i<0)return
    e.preventDefault()
    if(i===j)return
    strip.children[j].focus()
    strip.children[j].click()
   }
  }
  trigger.onclick=open
 }
 for(const d of document.querySelectorAll('dialog')){
  d.querySelector('.close').onclick=()=>d.close()
  d.onclick=e=>{
   const r=d.getBoundingClientRect()
   if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close()
  }
 }
 // Reference buttons represent length (sunflower) or radius, never a reflection percentage.
 function examples(k,selected,change){
  const group=el('examples'),row=group.closest('.refrow'),items=evidence[k].examples
  row.hidden=items.length<2
  if(row.hidden)return
  const length=k==='sun'
  el('refTitle').textContent=length?'花びらの長さに占める吸収域の割合':'中心からの吸収域（半径比）'
  function update(id){
   for(const b of group.children)b.setAttribute('aria-pressed',b.dataset.ref===id)
   const selected=items.find(x=>x.id===id)
   const hint=el('sampleHint')
   hint.textContent=length?({
    ANN1373:'付け根に近い部分だけが紫外線を吸収します。',
    ANN1183:'付け根から約半分までが紫外線を吸収します。',
    ANN1117:'付け根から先端まで、花びら全体が紫外線を吸収します。'
   }[selected?.id]||''):''
   hint.hidden=!hint.textContent
  }
  if(group.dataset.kind!==k){
   group.dataset.kind=k
   group.replaceChildren(...[...items].sort((a,b)=>a.ratio-b.ratio).map(x=>{
    const b=document.createElement('button'),pct=Number((100*x.ratio).toFixed(1))+'%'
    b.type='button';b.dataset.ref=x.id;b.setAttribute('aria-label',(length?'吸収域の長さ ':'吸収域の半径 ')+pct)
    const glyph=document.createElement('span')
    glyph.className='pattern';glyph.style.setProperty('--radius',((length ? .32+.68*x.ratio:x.ratio)*100)+'%')
    glyph.setAttribute('aria-hidden','true')
    b.append(glyph,pct)
    b.onclick=()=>{
     update(x.id);change(x.id)
     const viewer=el('viewer')
     if(viewer.getBoundingClientRect().bottom<100)viewer.scrollIntoView({block:'start'})
    }
    return b
   }))
  }
  update(selected)
 }
 return {mount,mark,examples,icon,displayName,openTerms}
})()
