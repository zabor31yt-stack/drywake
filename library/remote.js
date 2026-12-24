const packRoot='https://raw.githubusercontent.com/cvet/fonline-tla/b9292d76f637c830643d4606c2ff4887272e61ed/Resources/DataPacks/'
const inFlight=new Map()
async function fragment(e){
 if(inFlight.has(e.name))return inFlight.get(e.name)
 const job=(async()=>{
 const [pack,path,start,len,crc]=e.source
 const cacheKey=new URL('cached/b9292d76/'+e.name,location.href).href
 let cache
 try {cache=await caches.open('drywake-originals-1');const saved=await cache.match(cacheKey);if(saved)return saved.arrayBuffer()}catch{}
 let b
 {
  const r=await fetch(packRoot+pack,{headers:{Range:'bytes='+start+'-'+(start+len-1)}})
  if(r.status!==206){await r.body?.cancel();throw Error('Сервер не поддержал частичную загрузку')}
  const a=await r.arrayBuffer()
  if(a.byteLength!==len)throw Error('Неполный ответ')
  b=await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()
 }
 let c=-1
 for(const v of new Uint8Array(b)){c^=v;for(let j=0;j<8;j++)c=(c>>>1)^((c&1)?0xedb88320:0)}
 if((~c>>>0)!==crc)throw Error('Ошибка проверки файла')
 try{await cache?.put(cacheKey,new Response(b))}catch{}
 return b
 })()
 inFlight.set(e.name,job)
 try{return await job}catch(err){$('remote').textContent='Часть изображений недоступна. Можно добавить архив вручную.';throw err}finally{inFlight.delete(e.name)}
}
async function autoLoad(){
 let L=[],K=[]
 try{L=await KEEP.tx('readonly',s=>s.getAll());K=await KEEP.tx('readonly',s=>s.getAllKeys())}catch{}
 const files=L.map((b,i)=>new File([b],K[i]))
 try{
 const r=await fetch('ranges.json')
 if(!r.ok)throw Error()
 const groups={}
 for(const source of await r.json()){
 const [pack,path]=source
 if(!K.includes(pack))(groups[pack]??=[]).push({source,name:path.toLowerCase()})
 }
 $('remote').textContent='Графика из двух наборов подключена. Остальные наборы и звук можно добавить вручную.'
 await take([...Object.entries(groups).map(([name,entries])=>({name,entries})),...files],false)
 }catch{if(files.length)await take(files,false);$('remote').textContent='Каталог недоступен. Добавьте архивы вручную.'}
}

autoLoad();
