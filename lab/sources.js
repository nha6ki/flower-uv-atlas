'use strict'
function renderSources(k){
 const byId=id=>document.getElementById(id)
 function node(name,...parts){
  const el=document.createElement(name)
  el.append(...parts)
  return el
 }
 function link(url,title){
  const a=node('a',title)
  a.href=url
  a.rel='noreferrer'
  return a
 }
 const para=(...parts)=>node('p',...parts)
 const x=evidence[k], [name,,,,author]=atlasIndex[k]
 const nat='https://www.inaturalist.org/',gbif='https://www.gbif.org/species/'
 byId('sourceName').textContent=name
 // Cite each document once, even when it supplies multiple examples.
 const papers=new Map()
 if(x.measured){
  for(const sample of x.examples){
   const title=sample.author.replace(/^© (\d{4}) (.*?)(?: · .*)?$/,'$2（$1）').replace(' et al.',' ほか')
   papers.set(sample.url,['論文',title+(k==='sun'?' 図1':'')])
  }
 }else{
  for(const [url,title] of x.references){
   const pdf=/\.pdf\b/i.test(url)
   const paper=pdf||url.startsWith('https://doi.org/')
   const label=title.replace(' · ヒナギクの反射UV写真','')+(k==='J033'&&pdf?' 図27F':'')
   papers.set(url,[paper?'論文':'反射UV写真',label+(pdf?'（PDF）':'')])
  }
 }
 if(k==='sun')papers.set('https://cdn.elifesciences.org/articles/72072/elife-72072-fig1-data2-v1.xlsx',['測定値','UV吸収域の長さの割合（Excel）'])
 const records=byId('records')
 records.replaceChildren()
 for(const [url,[type,title]] of papers)records.append(para(node('span',type),link(url,title)))
 const photo=byId('photoCredit')
 const actions=para(link(nat+'photos/'+x.photo,'元の写真'),link(nat+'observations/'+x.observation,'観察記録'),link('https://creativecommons.org/licenses/by/4.0/deed.ja','CC BY 4.0'))
 actions.className='photoLinks'
 const host=node('span','iNaturalist')
 host.className='photoHost'
 photo.replaceChildren(para('© '+author,host),actions)
 if(x.grade!=='research')photo.append(para('写真の花の種類には不確かさが残ります。'))

 const tax=byId('taxon')
 const latin=node('i',x.latin)
 latin.lang='la'
 const nameLink=link(gbif+x.gbif,latin)
 nameLink.append('（GBIF）')
 tax.replaceChildren(para(nameLink))
 if(x.nameLink)tax.append(para(link(x.nameLink,'和名と学名の対応')))
 if(x.accepted)tax.append(para('GBIFの採用名は ',link(gbif+x.acceptedKey,x.accepted),' です。'))
 if(x.kew)tax.append(para('国内資料では ',node('i',x.alternate),' と記載されています。',link(x.kew,'Kewで確認')))
}
