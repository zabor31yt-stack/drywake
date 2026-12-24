<!DOCTYPE html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Drywake: библиотека компонентов</title><style>
:root{--bg:#f3ede1;--fg:#2b241c;--mut:#6d6152;--line:#cfc2aa;--stage:#a8916c;--acc:#a3431f;--on:#2b241c;--onf:#f3ede1;--good:#4c6b2c}
@media(prefers-color-scheme:dark){:root{--bg:#1d1915;--fg:#ece2d0;--mut:#a89a85;--line:#453b30;--stage:#8a7655;--acc:#e08a5e;--on:#ece2d0;--onf:#1d1915;--good:#a9c77f}}
*{box-sizing:border-box}[hidden]{display:none!important}body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.5 system-ui,sans-serif}
main{max-width:1240px;margin:auto;padding:28px 20px 70px}h1{font-size:28px;line-height:1.2;margin:0 0 6px;text-wrap:balance}h2{font-size:20px;margin:0 0 4px}h3{font-size:14px;margin:14px 0 4px;color:var(--mut);font-weight:600}p{margin:0 0 10px;max-width:68ch}.m{color:var(--mut)}
.row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0}
button,select,.file{font:inherit;font-size:15px;color:var(--fg);background:transparent;border:1px solid var(--line);padding:6px 11px;border-radius:4px;cursor:pointer;min-height:38px}select{background:var(--bg);max-width:100%}
button:hover,.file:hover{border-color:var(--acc)}button[aria-pressed=true]{background:var(--on);color:var(--onf);border-color:var(--on)}:focus-visible,.file:focus-within{outline:2px solid var(--acc);outline-offset:2px}
.file{display:inline-flex;align-items:center;border-color:var(--acc)}.file input{position:absolute;opacity:0;width:1px;height:1px}
.num{font-variant-numeric:tabular-nums;color:var(--mut)}.pick{display:flex;flex-wrap:wrap;gap:6px}.pick button{padding:4px;width:92px;line-height:1.2;font-size:13px}.pick canvas{display:block;width:100%;height:78px;object-fit:contain;image-rendering:pixelated;background:var(--stage)}.pick span{display:block;padding:3px 0 1px;overflow-wrap:anywhere}
#need{margin-top:48px}.tw{overflow-x:auto}table{border-collapse:collapse;width:100%;min-width:680px}th{text-align:left;color:var(--mut);font-weight:600;font-size:14px}th,td{padding:7px 12px 7px 0;border-bottom:1px solid var(--line);vertical-align:middle}td button{border:0;padding:4px 0;color:var(--acc);text-align:left;text-decoration:underline;text-underline-offset:3px}
#g{margin-top:44px}#gg{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px}#gg figure{margin:0;background:var(--stage);height:140px;display:flex;align-items:center;justify-content:center;padding:6px}#gg canvas{max-width:100%;max-height:100%;image-rendering:pixelated}#stage{touch-action:manipulation;display:block;width:100%;height:auto;background:var(--stage);image-rendering:pixelated;scroll-margin-top:120px}
.cap{display:grid;grid-template-columns:1fr 1fr;gap:0 24px;margin:18px 0 10px}.cap p{margin:0;min-width:0;display:grid;grid-row:span 2;grid-template-rows:subgrid}.cap b,.cap span{display:block;padding:6px 0;border-bottom:1px solid var(--line);overflow-wrap:anywhere}.cap b{font-weight:600;font-size:16px;color:var(--fg)}
#walkPanel{margin-bottom:10px;font-size:14px}#walkPanel .m{font-size:13px}#pp{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-width:88px}#fr{margin-left:auto;text-align:right}main>small,.cap p{font-size:13px;color:color-mix(in srgb,var(--fg) 60%,transparent)}.row{gap:3px}.row button,.row select,.row .file{font-size:13px;padding:3px 6px;min-height:30px}#fr{font-size:13px}#pp{min-width:72px}@media(pointer:coarse){.row button,.row select,.row .file{min-height:38px}}.sep{width:1px;align-self:stretch;background:var(--line);margin:0 4px}section{margin-top:40px}.ok{color:var(--good)}.bad{color:var(--acc)}td.n{font-variant-numeric:tabular-nums}tr[aria-current=true] td{background:color-mix(in srgb,var(--stage) 28%,transparent)}</style></head><body><main>
<h1>Библиотека компонентов</h1><small>Обновил Claude · <time datetime="2026-12-24T02:39:54Z">Thu 24 Dec 02:39 UTC</time></small><details><summary>Завершённые задачи · 10</summary><ol><li>Codex · <a href="https://github.com/zabor31yt-stack/drywake/pull/6" target="_blank" rel="noopener">Левая фигура ходит и бегает по клику ↗</a></li><li>Codex · <a href="https://github.com/zabor31yt-stack/drywake/issues/2" target="_blank" rel="noopener">Убраны подписи на полу и вводный текст ↗</a></li><li>Codex · <a href="https://github.com/zabor31yt-stack/drywake/issues/2" target="_blank" rel="noopener">Фигуры выровнены по гексам ↗</a></li><li>Codex · <a href="https://github.com/zabor31yt-stack/drywake/pull/3" target="_blank" rel="noopener">Автозагрузка двух наборов графики ↗</a></li><li>Claude · <a href="https://github.com/zabor31yt-stack/drywake/commit/a8cd9a3" target="_blank" rel="noopener">Курсор в полном экране ↗</a></li><li>Claude · <a href="https://github.com/zabor31yt-stack/drywake/commit/b48a430" target="_blank" rel="noopener">Справка по клавишам и обработка архивов ↗</a></li><li>Claude · <a href="https://github.com/zabor31yt-stack/drywake/commit/b48a430" target="_blank" rel="noopener">Откат установки ↗</a></li><li>Claude · <a href="https://github.com/zabor31yt-stack/drywake/commit/b48a430" target="_blank" rel="noopener">Обыск с соседнего гекса ↗</a></li><li>Claude · <a href="https://github.com/zabor31yt-stack/drywake/commit/b48a430" target="_blank" rel="noopener">Прицельный выстрел ↗</a></li><li>Claude · <a href="https://github.com/zabor31yt-stack/drywake/commit/b48a430" target="_blank" rel="noopener">Восстановление очков действия ↗</a></li></ol></details>
<div class="cap"><p id="c1"></p><p id="c2"></p></div>
<div id="walkPanel"><div class="row"><strong>Левая фигура</strong><button id="homeHex" disabled>Сброс позиции</button><button id="hexGrid" aria-pressed="true">Сетка</button><span style="min-width:110px;min-height:1.5em" id="walkState" role="status"></span></div><span class="m">Клик — идти · Двойной клик или Shift + клик — бежать. У скорпионов только ходьба.</span></div>
<canvas id="stage" role="img" aria-label="Наш персонаж и оригинал рядом"></canvas>
<div class="row"><button id="pp">Стоп</button><button id="p1">← кадр</button><button id="p2">кадр →</button><button id="tn">Повернуть</button><span class="num" id="fr"></span></div>
<div class="row"><span class="row" id="vw" style="margin:0"></span><span class="sep"></span><span class="row" id="zm" style="margin:0"></span></div>
<h3>Движение</h3><div class="row" id="mv"></div>
<h3>Персонаж</h3><div class="pick" id="pk"></div>
<h3>С кем сравнить</h3><div class="row"><select id="or" aria-label="Персонаж из оригинала"></select><label class="file">Добавить архивы<input type="file" id="fi" multiple accept=".dat,.zip,.DAT,.ZIP"></label><a href="https://github.com/cvet/fonline-tla/tree/master/Resources/DataPacks" target="_blank" rel="noopener" style="color:var(--acc)">Где взять</a></div>
<p class="m" id="remote">Подключаю графику…</p><p class="m" id="st" role="status"></p><div class="row" id="mm" hidden><span class="m" id="mt"></span><button id="fg">Забыть архивы</button></div>
<section><h2>Движения для MVP</h2><p class="m">Только то, что уже нужно в игре. Число кадров взято из файлов оригинала.</p><div class="tw"><table><thead><tr><th>Движение</th><th>У нас</th><th>В оригинале</th><th>Сравнение</th><th>Зачем в игре</th></tr></thead><tbody id="tb"></tbody></table></div></section>
<section><h2>Масштаб</h2><p class="m">Рост × ширина в точках, когда персонаж стоит. Среднее по шести сторонам.</p><div class="tw"><table><thead><tr><th>Наш</th><th>Оригинал</th><th>У нас</th><th>В оригинале</th><th>Сравнение</th></tr></thead><tbody id="sz"></tbody></table></div></section>
<section id="cur"><h2>Курсоры</h2><p class="m">Слева наш, справа оригинал из fo_art.zip. Наведи мышь на поле «Проверить», чтобы увидеть курсор в деле.</p><div class="tw"><table><thead><tr><th>Состояние</th><th>Наш</th><th>Оригинал</th><th>Когда появляется</th><th>Проверить</th></tr></thead><tbody id="ct"></tbody></table></div></section>
<section id="ctl"><h2>Управление</h2><p class="m">Мышь, Shift и Alt. Проверено по коду Drywake и The Life After.</p><div class="tw"><table><thead><tr><th>Что нажать</th><th>В Drywake</th><th>В The Life After</th></tr></thead><tbody id="cl"></tbody></table></div></section>
<section id="keys"><h2>Горячие клавиши</h2><p class="m">Описание взято из справки The Life After. Рядом видно, работает ли клавиша в коде Цвета и есть ли она у нас.</p><div class="tw"><table><thead><tr><th>Клавиша</th><th>Что делает по справке</th><th>В коде Цвета</th><th>В Drywake</th></tr></thead><tbody id="kt"></tbody></table></div></section>
<section id="snd"><h2>Звуки</h2><p class="m" id="sm">Нужен файл fo_sound.zip: добавь его кнопкой «Добавить архивы» вверху.</p><div id="sw" hidden><div class="tw"><table><thead><tr><th>Что происходит</th><th>Послушать</th></tr></thead><tbody id="sg"></tbody></table></div><h3>Все звуки из архива</h3><div class="row"><input id="sf" type="search" placeholder="Имя файла, например wind" aria-label="Найти звук" style="font:inherit;padding:6px 11px;min-height:38px;background:transparent;color:inherit;border:1px solid var(--line);border-radius:4px"><span class="m" id="sc"></span></div><div class="row" id="sl"></div></div></section>
<section id="g" hidden><h2>Мир: стены, дома, предметы</h2><div class="row" id="gr"></div><div id="gg"></div></section></main><script>__CURSORS__</script><script>__SOUND__</script><script>
const PAL=Uint8Array.from(atob("AAAAAOzs7P/c3Nz/zMzM/7y8vP+wsLD/oKCg/5CQkP+AgID/dHR0/2RkZP9UVFT/SEhI/zg4OP8oKCj/ICAg//zs7P/s2Nj/3MTE/9CwsP/AoKD/sJCQ/6SAgP+UcHD/hGBg/3hUVP9oRET/WDg4/0wsLP88JCT/LBgY/yAQEP/s7Pz/2Njs/8TE3P+wsND/oKDA/5CQsP+AgKT/cHCU/2BghP9UVHj/RERo/zg4WP8sLEz/JCQ8/xgYLP8QECD//LDw/8RgqP9oJGD/TBRI/zgMNP8oECT/JAQk/xwMGP/8/Mj//Px8/+TYDP/MuBz/uJwo/6SIMP+QeCT/fGgY/2xYEP9YSAj/SDgE/zQoAP8gGAD/2Pyc/7TYhP+YuHD/eJhc/1x4SP9AWDT/KDgg/3BgUP9USDT/ODAg/2h4UP9weCD/cGgo/2BgJP9MRCT/ODAg/5ysnP94lHj/WHxY/0BoQP84WFj/MExI/yhEPP8gPCz/HDAk/xQoGP8QIBD/GDAY/xAkDP8IHAT/BBQA/wQMAP+MnJz/eJSY/2SIlP9QfJD/QGyM/zBYjP8sTHz/KERs/yA4XP8cMEz/GChA/5ykpP84SGj/UFhY/1hohP84QFD/vLy8/6ykmP+gkHz/lHxg/4hoTP98WDT/cEgk/2Q8FP9YMAj//MzM//ywsP/8mJj//Hx8//xkZP/8SEj//DAw//wAAP/gAAD/xAAA/6gAAP+QAAD/dAAA/1gAAP9AAAD//ODI//zElP/8uHj//Kxg//ycSP/8lCz//IgU//x8AP/cbAD/wGAA/6RQAP+ERAD/aDQA/0wkAP8wGAD/+NSk/9iweP/IoGT/vJBU/6yARP+cdDT/jGQo/3xYHP9wTBT/YEAI/1A0BP9AKAD/NCAA//zkuP/oyJj/1Kx8/8SQZP+wdEz/oFw4/5BMLP+EPCD/eCwY/2wgEP9cFAj/SAwE/zwEAP/86Nz/+NS8//TAoP/wsIT/8KBs//CUXP/YgFT/wHBI/6hgQP+QUDj/eEAw/2AwJP9IJBz/OBgU/2TkZP8UmBT/AKQA/1BQSP8AbAD/jIyE/xwcHP9oUDj/MCgg/4xwYP9IOCj/DAwM/zw8PP9sdGz/eIR4/4iUiP+UpJT/WGhg/2BwaP88+AD/ONQI/zS0EP8wlBT/KHQY//z8/P/w7ND/0LiI/5h8UP9oWDz/UEAk/zQoHP8YEAz/AwMD/wBsAP8Lcwf/G3sP/yuDG/9ra2//Y2d//1drj/8Ak6P/a7v///8AAP/XAAD/kysL//93AP//OwD/RwAA/3sAAP+zAAD/ewAA/0cAAP9TPyv/Szsr/0M3J/8/Myf/Ny8j/zMrI//8AAD//////w=="),c=>c.charCodeAt(0));
const $=i=>document.getElementById(i),el=(t,p,x)=>{const e=document.createElement(t);Object.assign(e,p);x&&x.append(e);return e};
const chips=(root,items,cur,fn)=>{root.textContent='';for(const[k,n]of items){const b=el('button',{textContent:n},root);b.setAttribute('aria-pressed',k===cur);b.onclick=()=>fn(k)}};
function frm(buf){const v=new DataView(buf);if(v.getUint32(0)!==4)throw Error('Это не файл FRM');const fps=v.getUint16(4)||10,n=v.getUint16(8),offs=[...Array(6)].map((_,i)=>v.getUint32(34+i*4)),dirs=[];let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
 offs.filter((o,i)=>offs.indexOf(o)===i).forEach((o,di)=>{let p=62+o,ax=0,ay=0;const L=[];for(let i=0;i<n;i++){const w=v.getUint16(p),h=v.getUint16(p+2),s=v.getUint32(p+4);ax+=v.getInt16(p+8);ay+=v.getInt16(p+10);if(w*h!==s||p+12+s>buf.byteLength)throw Error('Файл повреждён');const X=ax-(w>>1),Y=ay-h;L.push({w,h,X,Y,p:p+12});x0=Math.min(x0,X);y0=Math.min(y0,Y);x1=Math.max(x1,X+w);y1=Math.max(y1,Y+h);p+=12+s}dirs.push(L)});
 const W=x1-x0+4,H=y1-y0+4,px=new Uint8Array(buf);
 return{w:W,h:H,fps,frames:dirs.map(L=>L.map(f=>{const c=el('canvas',{width:W,height:H}),x=c.getContext('2d'),im=x.createImageData(f.w,f.h);for(let i=0;i<f.w*f.h;i++){const k=px[f.p+i];if(k){im.data[i*4]=PAL[k*4];im.data[i*4+1]=PAL[k*4+1];im.data[i*4+2]=PAL[k*4+2];im.data[i*4+3]=255}}x.putImageData(im,f.X-x0+2,f.Y-y0+2);return c}))}}
async function dat(file){const t=new DataView(await file.slice(file.size-8).arrayBuffer()),ts=t.getUint32(0,true);if(t.getUint32(4,true)!==file.size||ts>file.size)throw Error('Это не архив Fallout 2');
 const b=await file.slice(file.size-ts-8,file.size-8).arrayBuffer(),v=new DataView(b),n=v.getUint32(0,true),out=[];let p=4;for(let i=0;i<n;i++){const l=v.getUint32(p,true),name=new TextDecoder('latin1').decode(new Uint8Array(b,p+4,l)).toLowerCase();p+=4+l;out.push({name,z:v.getUint8(p),packed:v.getUint32(p+5,true),off:v.getUint32(p+9,true)});p+=13}return out}
async function zip(file){const n0=Math.max(0,file.size-66000),t=new DataView(await file.slice(n0).arrayBuffer());let i=t.byteLength-22;while(i>=0&&t.getUint32(i,true)!==0x06054b50)i--;if(i<0)throw Error('Это не архив ZIP');
 const n=t.getUint16(i+10,true),sz=t.getUint32(i+12,true),of=t.getUint32(i+16,true),b=await file.slice(of,of+sz).arrayBuffer(),v=new DataView(b),out=[];let p=0;for(let k=0;k<n;k++){const l=v.getUint16(p+28,true);out.push({zip:1,name:new TextDecoder('latin1').decode(new Uint8Array(b,p+46,l)).toLowerCase(),z:v.getUint16(p+10,true),packed:v.getUint32(p+20,true),head:v.getUint32(p+42,true)});p+=46+l+v.getUint16(p+30,true)+v.getUint16(p+32,true)}return out}
const read=async(f,e)=>{if(e.source)return fragment(e);if(e.zip){const l=new DataView(await f.slice(e.head,e.head+30).arrayBuffer());e.off=e.head+30+l.getUint16(26,true)+l.getUint16(28,true)}const s=f.slice(e.off,e.off+e.packed);return e.z?await new Response(s.stream().pipeThrough(new DecompressionStream(e.zip?'deflate-raw':'deflate'))).arrayBuffer():await s.arrayBuffer()};

const WHO={
 suit:['Герой и броня',{hmjmps:'Мужчина, синий комбинезон',hfjmps:'Женщина, синий комбинезон',hmbjmp:'Лысый, синий комбинезон',hmwarr:'Мужчина, племя',hfprim:'Женщина, племя',hmmaxx:'Мужчина, кожаная куртка',hfmaxx:'Женщина, кожаная куртка',hmlthr:'Мужчина, кожаная броня',hflthr:'Женщина, кожаная броня',hmmetl:'Мужчина, металлическая броня',hfmetl:'Женщина, металлическая броня',hmbmet:'Лысый, металлическая броня',hmcmbt:'Мужчина, боевая броня',hfcmbt:'Женщина, боевая броня',hapowr:'Силовая броня Братства',hanpwr:'Улучшенная силовая броня',harobe:'Человек в мантии',hmljmp:'Длинноволосый, синий комбинезон'}],
 men:['Мужчины',{nmwarr:'Абориген',nmpeas:'Крестьянин',nmbpea:'Крестьянин, лысый',nmbrlp:'Работяга',nmbsnp:'Бродяга в жилете',nmlosr:'Нищий',nmlthr:'Кожаная броня',nmmaxx:'Бандит в куртке',nmgang:'Гангстер, шляпа',nmrgng:'Гангстер, костюм',nmbonc:'Вышибала',nmbrsr:'Громила',nmboxx:'Боксёр',nmcopp:'Полицейский',nmdocc:'Доктор',nmlabb:'Лаборант',nmfatt:'Толстяк',nmgrch:'Старик, механик',nmmexi:'Мексиканец',nmmyrn:'Парень, химик',nmnice:'Горожанин в костюме',nmoldd:'Старик в кресле',nmasia:'Азиат',nmvalt:'Житель убежища',nachld:'Ребёнок',nablue:'Синий комбинезон',nabrwn:'Коричневая одежда',nawhit:'Белая одежда',narobe:'Мантия',napowr:'Силовая броня'}],
 women:['Женщины',{nfprim:'Аборигенка',nfpeas:'Крестьянка',nfbrlp:'Работница',nfmaxx:'Бандитка в куртке',nfmetl:'Металлическая броня',nftrmp:'Девушка из бара',nfnice:'Горожанка',nfasia:'Азиатка',nfvalt:'Жительница убежища',nfvred:'Рыжая в комбинезоне',nflynn:'Начальница'}],
 mut:['Мутанты и гули',{mamtnt:'Супермутант',mamtn2:'Супермутант, броня',naghul:'Гуль',navgul:'Гуль 2',naglow:'Светящийся гуль',maboss:'Босс в броне',mabos2:'Босс, часть 2',masphn:'Парящий мутант',mathng:'Кентавр',marobe:'Мутант в мантии'}],
 beast:['Звери',{mascrp:'Большой скорпион',mascp2:'Маленький скорпион',maclaw:'Коготь',maclw2:'Коготь, маленький',maddog:'Собака',mabrom:'Корова двухголовая',mabran:'Корова 2',magcko:'Геккон золотой',magko2:'Геккон серебряный',mafire:'Геккон огненный',mamrat:'Крот-крыса',mamurt:'Свинокрыса',masrat:'Крыса',maantt:'Муравей',mamant:'Богомол',malien:'Чужой',maquen:'Королева чужих',madegg:'Яйцо',maplnt:'Хищное растение'}],
 robo:['Роботы',{marobo:'Робот с мозгом',marobt:'Робот-часовой',mahand:'Робот-помощник',mafeye:'Летающий глаз',macybr:'Киберпёс',magunn:'Пушка',magun2:'Пушка 2'}]};
const KEEP={open:()=>new Promise((r,j)=>{const q=indexedDB.open('dw-lib',1);q.onupgradeneeded=()=>q.result.createObjectStore('f');q.onsuccess=()=>r(q.result);q.onerror=()=>j(q.error);q.onblocked=()=>j(Error('blocked'))}),
 async tx(m,f){const d=await KEEP.open();return new Promise((r,j)=>{const t=d.transaction('f',m),q=f(t.objectStore('f'));t.oncomplete=()=>{d.close();r(q&&q.result)};t.onerror=t.onabort=()=>{d.close();j(t.error||Error('no space'))}})}};
const G=$('g'),GG=$('gg'),GRR=$('gr'),CAT={scenery:'Окружение',walls:'Стены и дома',tiles:'Земля и крыши',items:'Предметы',inven:'Предметы в инвентаре',intrface:'Интерфейс'};
let galleryObserver;
function gallery(f,L){galleryObserver?.disconnect();G.hidden=!L.length;GRR.textContent='';GG.textContent='';if(!L.length)return;const cat=e=>e.name.split(/[\\/]/).slice(-2)[0],cs=Object.keys(CAT).filter(c=>L.some(e=>cat(e)===c));const sel=el('select',{ariaLabel:'Что показать'},GRR);cs.forEach(c=>el('option',{value:c,textContent:CAT[c]},sel));const p1=el('button',{textContent:'← назад'},GRR),p2=el('button',{textContent:'дальше →'},GRR),n=el('span',{className:'num'},GRR);let pg=0,job=0;const N=48;
 const show=async()=>{const me=++job,M=L.filter(e=>cat(e)===sel.value),P=Math.ceil(M.length/N);pg=(pg+P)%P;n.textContent=`Страница ${pg+1} из ${P}, всего ${M.length}`;GG.textContent='';for(const e of M.slice(pg*N,pg*N+N)){try{const q=frm(await read(e.file,e));if(me!==job)return;const fg=el('figure',{title:e.name.split(/[\\/]/).pop()},GG);fg.append(q.frames[0][0])}catch(x){}}};
 sel.onchange=()=>{pg=0;show()};p1.onclick=()=>{pg--;show()};p2.onclick=()=>{pg++;show()};
 if(!window.IntersectionObserver){show();return}
 galleryObserver=new IntersectionObserver(([entry],observer)=>{if(entry.isIntersecting){observer.disconnect();show()}},{rootMargin:"150px"});galleryObserver.observe(G)}

const OURS=__OURS__,ORIG=__ORIG__;
const CH=[['f0_0','Герой в шляпе','hmlthr'],['f1_0','Житель убежища 41','hmjmps'],['f2_0','Абориген','hmwarr'],['f0_1','Герой, синий плащ','hmmetl'],['f0_2','Герой, песочный плащ','hmcmbt'],['f1_1','Житель убежища, хаки','hmbjmp'],['f3_0','Рейдер','hmmaxx'],['sbig','Большой скорпион','mascrp'],['ssmall','Маленький скорпион','mascp2'],['f0_3','Торговец','nmgrch'],['f3_1','Бармен','nmpeas'],['f2_1','Старый абориген','nmdocc']].filter(c=>OURS[c[0]]).map(([id,name,o])=>({id,name,o,...OURS[id],bug:id[0]==='s'}));
const MAN=[['Стоит',['aa'],'Ожидание, иногда переминается'],['Ходьба',['ab'],'2 гекса за 8 кадров'],['Бег',['at'],'4 гекса за 10 кадров, тратит очки действия'],['Поднимает пистолет',['hh'],'Перед выстрелом'],['Выстрел',['hj'],'Основное оружие'],['Опускает пистолет',['hi'],'После выстрела'],['Попадание',['ao'],'Видно, что в тебя попали'],['Обыск тела',['ak'],'Скорпион, рейдер'],['Открывает сундук',['al'],'Сундуки, позже двери'],['Падение',['ba','bo','bb','bp'],'Убитый остаётся лежать'],['Удар кулаком',['aq'],'Второй слот, без оружия']];
const BUG=[['Стоит',['aa'],'Ожидание'],['Ходьба',['ab'],'Идёт к тебе'],['Удар хвостом',['aq'],'Его атака'],['Попадание',['ao'],'Видно, что ты попал'],['Гибель',['ba','bo','bb','bp'],'Остаётся лежать, можно обыскать']];
const mvs=c=>c.bug?BUG:MAN,name={};for(const k in WHO)for(const n in WHO[k][1])name[n]=[k,WHO[k][1][n]];
const db={},had=new Set;let world=[],cur=CH[0],mv=1,orig=cur.o,dir=2,t=0,run=true,view='side',zoom=3,own=null,ori=null,tok=0;
try{run=!matchMedia('(prefers-reduced-motion:reduce)').matches}catch{}
const img={},load=s=>img[s]??=new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=s});
/* one set of frames for the stage: foot of every frame is at 0,0; sizes in map pixels */
async function ourSet(c,m){if(m>=c.n.length)return null;const im=await load(`art/${c.id}.webp`),y0=c.n.length>0?m*c.h*6:0;return{n:c.n[m],draw:(g,d,i)=>g.drawImage(im,i*c.w,y0+d*c.h,c.w,c.h,-c.ox/1.5,-c.oy/1.5,c.w/1.5,c.h/1.5)}}
function parse(buf){const v=new DataView(buf),n=v.getUint16(8),px=new Uint8Array(buf);if(v.getUint32(0)!==4||!n||n>200)throw Error('файл повреждён');return{n,fps:v.getUint16(4)||10,dirs:[...Array(6)].map((_,d)=>{let p=62+v.getUint32(34+d*4),x=v.getInt16(10+d*2),y=v.getInt16(22+d*2);return[...Array(n)].map(()=>{const w=v.getUint16(p),h=v.getUint16(p+2);x+=v.getInt16(p+8);y+=v.getInt16(p+10);const o={w,h,x,y,p:p+12};if(!w||!h||w>2000||h>2000||p+12+w*h>px.length)throw Error('файл повреждён');p+=12+v.getUint32(p+4);return o})}),px}}
async function origSet(o,m,walk){let a=m[1].find(a=>db[o]?.[a]);if(!a&&m[1][0]==='ba'){o=o[0]==='m'?'mascp2':'hmwarr';a=db[o]?.ba&&'ba'}/* these archives keep one fall for all */if(!a)return null;const e=db[o][a];if(e.length>1)return null;const q=parse(await read(e[0].file,e[0]));q.file=(o+a).toUpperCase();const pic={};
 q.draw=(g,d,i)=>{const L=q.dirs[d],f=L[i],k=d+'.'+i;if(!pic[k]){const c=el('canvas',{width:f.w,height:f.h}),x=c.getContext('2d'),im=x.createImageData(f.w,f.h);for(let j=0;j<f.w*f.h;j++){const u=q.px[f.p+j];if(u){im.data.set(PAL.subarray(u*4,u*4+3),j*4);im.data[j*4+3]=255}}x.putImageData(im,0,0);pic[k]=c}
  let x=f.x,y=f.y;if(walk){const z=L[L.length-1];x-=z.x*(i+1)/L.length;y-=z.y*(i+1)/L.length}g.drawImage(pic[k],Math.round(x-f.w/2),Math.round(y-f.h+5))};return q}
const cv=$('stage'),still=()=>[ORIG[orig],cur];
// Coordinates are relative to the left figure's initial hex.
const steps=[[16,-12],[32,0],[16,12],[-16,12],[-32,0],[-16,-12]]
let priorClick=null
let stageBox,actor=null,goal=null,grid=true
function resetWalk(){
 priorClick=actor=goal=null
 $('walkState').textContent=''
 $('homeHex').disabled=true
}
function route(from,to){
 const q=[{x:from.x,y:from.y,path:[]}],seen=new Set()
 for(const p of q){
  const key=p.x+','+p.y
  if(seen.has(key))continue
  seen.add(key)
  if(p.x===to.x&&p.y===to.y)return p.path
  steps.forEach(([dx,dy],d)=>{
   const x=p.x+dx,y=p.y+dy
   if(stageBox.cells.has(x+','+y))q.push({x,y,path:[...p.path,{x,y,d}]})
  })
 }
 return []
}
function stagePoint(e){
 if(!stageBox||view!=='side'||!own)return null
 const {width,height,left,top}=cv.getBoundingClientRect(),{k,gap,cells}=stageBox
 const x=(e.clientX-left-width/2)/k+gap,y=(e.clientY-top-height)/k+26
 // Use the actual hex outline so clicks outside the walkable band never snap to a nearby tile.
 const row=Math.round(y/12)
 for(let r=row-1;r<=row+1;r++){
  const phase=(r&1)*16
  const hx=Math.round((x-phase)/32)*32+phase,hy=r*12,dx=Math.abs(x-hx)
  if(dx<=16&&Math.abs(y-hy)<=8-dx/4){
   const cell=cells.get(hx+','+hy)
   return cell||{x:hx,y:hy,blocked:true}
  }
 }
 return null
}
cv.onpointermove=e=>{goal=stagePoint(e);paint()}
cv.onpointerleave=()=>{goal=null;paint()}
cv.onclick=async e=>{
 const target=stagePoint(e)
 if(!target||target.blocked){priorClick=null;return}
 const twice=priorClick?.target===target&&e.timeStamp-priorClick.time<500
 priorClick=twice?null:{target,time:e.timeStamp}
 const key=tok,model=cur
 const m=(e.shiftKey||twice)&&!model.bug?2:1
 const [idle,motion]=await Promise.all([ourSet(model,0),ourSet(model,m)])
 if(key!==tok||!motion||!idle)return
 const a=actor??={x:0,y:0,d:dir,elapsed:0,path:[],idle,clock:0}
 // Finish the current step when the destination changes.
 const first=a.path[0],path=route(first||a,target)
 if(!first&&!path.length){if(!a.motion)resetWalk();paint();return}
 a.path=first?[first,...path]:path
 if(first)a.elapsed/=a.step
 const meta=ORIG[model.o]?.mv[m]
 a.motion=motion;a.m=m;a.period=Math.floor(1000/(meta?.[1]||10))*(meta?.[0]||motion.n)
 a.step=a.period/(m===2?4:2)
 if(first)a.elapsed*=a.step
 a.d=a.path[0].d;a.clock=0
 $('homeHex').disabled=false
 $('walkState').textContent=m===2?'Бег':model.bug&&e.shiftKey?'Ходьба':'Ходьба'
 pause(true);paint()
}
function advanceWalk(ms){
 const a=actor
 if(!a)return
 a.clock+=ms
 if(!a.path.length)return
 a.elapsed+=ms
 while(a.path.length&&a.elapsed>=a.step){
  const p=a.path.shift()
  a.x=p.x;a.y=p.y;a.elapsed-=a.step
  if(a.path.length)a.d=a.path[0].d
  else{a.elapsed=a.clock=0;$('walkState').textContent='На месте'}
 }
}
function drawActor(g,gap){
 const a=actor,next=a.path[0],u=next?a.elapsed/a.step:0
 const set=next?a.motion:a.idle
 const period=next?a.period:Math.floor(1000/(ORIG[cur.o]?.mv[0]?.[1]||10))*set.n
 g.save()
 g.translate(-gap+a.x+(next?next.x-a.x:0)*u,a.y+(next?next.y-a.y:0)*u)
 set.draw(g,a.d,Math.floor(a.clock%period*set.n/period))
 g.restore()
}
$('homeHex').onclick=()=>{resetWalk();paint()}
$('hexGrid').onclick=()=>{grid=!grid;$('hexGrid').setAttribute('aria-pressed',grid);paint()}

function paint(){const wide=cv.clientWidth||800,k=Math.max(1,Math.min(zoom,wide/(view==='side'?230:130))),big=cur.bug&&cur.id==='sbig',H=Math.round((big?150:118)*k),dpr=Math.min(2,devicePixelRatio||1);if(cv.width!==Math.round(wide*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(wide*dpr);cv.height=Math.round(H*dpr)}
 const g=cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.setTransform(dpr*k,0,0,dpr*k,cv.width/2,cv.height-dpr*k*26);g.imageSmoothingEnabled=false;
 const W=wide/k/2,side=view==='side',gap=side?(big?64:48):0;
 $('walkPanel').hidden=!side
 cv.style.cursor=side?'crosshair':'default'
 if(side){
  if(!stageBox||stageBox.W!==W||stageBox.gap!==gap||stageBox.k!==k){
   const cells=new Map()
   for(let y=-24;y<=12;y+=12)for(let x=(Math.floor((-W+gap)/32)-1)*32+(y%24?16:0);x-gap<=W-16;x+=32){
    if(x-gap>=-W+16&&(Math.abs(x-gap*2)>= (big?48:32)||y===-24))cells.set(x+','+y,{x,y})
   }
   stageBox={W,k,gap,cells}
   resetWalk()
  }
  if(goal){
   g.fillStyle='rgba(255,238,174,.47)';g.beginPath()
   for(const [dx,dy] of [[0,-8],[16,-4],[16,4],[0,8],[-16,4],[-16,-4]])g.lineTo(goal.x-gap+dx,goal.y+dy)
   g.fill()
  }
 }
 const phase=gap%32;g.strokeStyle='rgba(43,36,28,.22)';g.lineWidth=.5;const cx=Math.ceil(W/32)+1;if(grid||!side)for(let r=-10;r<4;r++)for(let c=-cx;c<=cx;c++){const x=c*32+(r&1)*16+phase,y=r*12;g.beginPath();g.moveTo(x,y-8);g.lineTo(x+16,y-4);g.lineTo(x+16,y+4);g.moveTo(x,y-8);g.lineTo(x-16,y-4);g.lineTo(x-16,y+4);g.stroke()}
 const o=ORIG[orig];
 const put=(set,x,a)=>{if(!set)return;g.save();g.translate(x,0);g.globalAlpha=a;const i=run||set===own?t%set.n:Math.min(set.n-1,t%set.n);set.draw(g,dir,own&&ori&&set!==own&&set.n!==own.n?Math.floor((t%own.n)*set.n/own.n):i);g.restore()};
 const line=(h,x0,x1,c)=>{g.strokeStyle=c;g.lineWidth=.6;g.setLineDash([3,2]);g.beginPath();g.moveTo(x0,-h+5);g.lineTo(x1,-h+5);g.stroke();g.setLineDash([])};
 if(o)line(o.h,-W,W,'rgba(40,70,120,.8)');
 if(view==='side'){if(actor)drawActor(g,gap);else put(own,-gap,1);put(ori,gap,1)}else if(view==='over'){put(own,0,1);put(ori,0,.55)}else if(view==='ours')put(own,0,1);else put(ori,0,1);
 if(side&&goal?.blocked){
  g.save()
  g.translate(Math.max(-W+6,Math.min(W-6,goal.x-gap)),Math.max(32-H/k,Math.min(20,goal.y)))
  g.beginPath();g.moveTo(-5,-4);g.lineTo(5,4);g.moveTo(-5,4);g.lineTo(5,-4)
  g.strokeStyle='#381815';g.lineWidth=3;g.stroke()
  g.strokeStyle='#ff6849';g.lineWidth=1.5;g.stroke();g.restore()
 }
 g.setTransform(dpr,0,0,dpr,0,0);g.font='600 13px system-ui,sans-serif';g.fillStyle='#2b241c';g.textAlign='center';
 $('fr').textContent=own?`Кадр ${t%own.n+1} из ${own.n}`+(ori&&ori.n!==own.n?`, в оригинале ${ori.n}`:'')+`, сторона ${dir+1} из 6`:''}
const word=(a,b)=>{const d=Math.round((a/b-1)*100);return Math.abs(d)<=5?'<span class="ok">совпадает</span>':`<span class="bad">${d>0?'+':''}${d}%</span>`};
function caps(){const m=mvs(cur)[mv],o=ORIG[orig],om=o?.mv[mv],same=om&&om[0]===cur.n[mv];
 $('c1').innerHTML=`<b>Наш: ${cur.name}</b><span>${m[0]}: ${cur.n[mv]||'нет'} ${cur.n[mv]?'кадров':''}. Рост ${cur.sh}, ширина ${cur.sw}.</span>`;
 $('c2').innerHTML=`<b>Оригинал: ${name[orig]?.[1]||orig}</b><span>${ori?ori.n+' кадров, файл '+ori.file:om?om[0]+' кадров':'такого движения нет в файлах'}.${o?` Рост ${o.h}, ширина ${o.w}.`:''}</span>`}
async function show(){resetWalk();const me=++tok,M=mvs(cur);if(mv>=M.length)mv=1;chips($('mv'),M.map((m,i)=>[i,m[0]]),mv,k=>{mv=k;t=0;show()});
 chips($('vw'),[['side','Рядом'],['over','Поверх'],['ours','Наш'],['orig','Оригинал']],view,k=>{view=k;show()});chips($('zm'),[[2,'×2'],[3,'×3'],[4,'×4']],zoom,k=>{zoom=k;show()});
 for(const b of $('pk').children)b.setAttribute('aria-pressed',b.dataset.i===cur.id);
 let a=null,b=null;try{a=await ourSet(cur,mv)}catch{}try{b=await origSet(orig,M[mv],mv===1||(mv===2&&!cur.bug))}catch(x){if(me===tok)$('st').textContent='Оригинал не открылся: '+x.message+'.'}if(me!==tok)return;own=a;ori=b;caps();table();paint()}
function table(){const tb=$('tb');tb.textContent='';const M=mvs(cur),o=ORIG[orig];M.forEach((m,i)=>{const tr=el('tr',{},tb);tr.setAttribute('aria-current',i===mv);const b=el('button',{textContent:m[0]},el('td',{},tr));b.onclick=()=>{mv=i;t=0;show();cv.scrollIntoView({block:'nearest',behavior:'smooth'})};const n=cur.n[i],q=o?.mv[i]?.[0];el('td',{className:'n',textContent:n||'нет'},tr);el('td',{className:'n',textContent:q||'нет файла'},tr);el('td',{innerHTML:!n||!q?'':n===q?'<span class="ok">совпадает</span>':Math.abs(n-q)===1?(n>q?'у нас на 1 кадр больше':'у нас на 1 кадр меньше'):'<span class="bad">отличается</span>'},tr);el('td',{textContent:m[2]},tr)})}
function sizes(){const tb=$('sz');tb.textContent='';for(const c of CH){const o=ORIG[c.o],tr=el('tr',{},tb),b=el('button',{textContent:c.name},el('td',{},tr));b.onclick=()=>{pick(c)};el('td',{textContent:name[c.o]?.[1]||c.o},tr);el('td',{className:'n',textContent:c.sh+' × '+c.sw},tr);el('td',{className:'n',textContent:o.h+' × '+o.w},tr);el('td',{innerHTML:'рост '+word(c.sh,o.h)},tr)}}
function origs(){const s=$('or');s.textContent='';const have=Object.keys(db),L=have.length?have:Object.keys(ORIG);for(const k in WHO){const N=Object.keys(WHO[k][1]).filter(n=>L.includes(n));if(!N.length)continue;const g=el('optgroup',{label:WHO[k][0]},s);N.forEach(n=>el('option',{value:n,textContent:WHO[k][1][n]},g))}if(![...s.options].some(o=>o.value===orig))el('option',{value:orig,textContent:name[orig]?.[1]||orig},s);s.value=orig}
function pick(c){cur=c;orig=c.o;t=0;origs();show();cv.scrollIntoView({block:'nearest',behavior:'smooth'})}
for(const c of CH){const b=el('button',{},$('pk'));b.dataset.i=c.id;const k=el('canvas',{width:c.w,height:c.h},b);el('span',{textContent:c.name},b);load(`art/${c.id}.webp`).then(im=>k.getContext('2d').drawImage(im,0,2*c.h,c.w,c.h,0,0,c.w,c.h)).catch(()=>{});b.onclick=()=>pick(c)}
$('or').onchange=e=>{orig=e.target.value;t=0;show()};
const pause=v=>{run=v;$('pp').innerHTML=`<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="${v?'M2.5 2.5h11v11h-11z':'M3.5 1.5v13L14 8z'}"/></svg>${v?'Стоп':'Пуск'}`};pause(run);$('pp').onclick=()=>pause(!run);$('p1').onclick=()=>{pause(false);t=(t+((own?.n||1)-1))%(own?.n||1);paint()};$('p2').onclick=()=>{pause(false);t++;paint()};$('tn').onclick=()=>{resetWalk();dir=(dir+1)%6;paint()};
let last=0,frameMs=0
const tick=n=>{
 const dt=last?Math.min(n-last,100):0;last=n
 if(run&&own&&!document.hidden){
  const period=Math.max(1,Math.floor(1000/(ori?.fps||ORIG[orig]?.mv[mv]?.[1]||10)))
  frameMs+=dt
  const count=Math.floor(frameMs/period)
  t+=count;frameMs-=count*period
  advanceWalk(dt)
  if(count||actor)paint()
 }
 requestAnimationFrame(tick)
};requestAnimationFrame(tick);addEventListener('resize',paint);
/* cursors */
const CU=[[1,'Обычный','С него начинается игра. Клик по земле: идти. Сам находит, что можно сделать'],[2,'Говорить','Над жителем'],[3,'Обыскать','Над убитым врагом и сундуком, при любом курсоре, сразу после боя'],[4,'Осмотреть','Над живым врагом: имя и здоровье'],[5,'Атака','Клавиша A или 3, враг не под курсором. Esc возвращает обычный'],[6,'Атака, цель есть','Над врагом. Рядом шанс попасть в процентах'],[8,'Карта едет','У края экрана, восемь сторон']];
/* cursors of the original that the game does not have yet: files of fo_art.zip */
const MORE=[['Край карты',['scrnx','scrnex','screx','scrsex','scrsx','scrswx','scrwx','scrnwx'],'Мышь у края экрана, но карта дальше не едет. Восемь сторон'],['Рука',['hand'],'Над вещами в окнах: взять и перетащить'],['Предмет или навык',['crossuse'],'Выбрать, к чему применить: аптечку, отмычку, ремонт'],['Ожидание',['wait2'],'Игра занята, надо подождать'],['Меню действий',['rotaten','pushn','skilln','invenn','unloadn','dropn','canceln'],'Держать левую кнопку на цели: повернуться, толкнуть, навык, инвентарь, разрядить, бросить, отмена']];
async function cursors(){const tb=$('ct');tb.textContent='';const pics={};for(const L of[...Object.values(DWCur.FILES),...MORE.map(m=>m[1])])for(const n of L)if(!pics[n]){const e=world.find(e=>e.name.endsWith('intrface/'+n+'.frm')||e.name.endsWith('intrface\\'+n+'.frm'));if(e)try{pics[n]=raw(await read(e.file,e))}catch{}}
 const cell=(tr,o)=>{const td=el('td',{},tr);if(!o){td.textContent='нужен fo_art.zip';td.className='m';return}o.c.style.cssText=`width:${o.w}px;height:${o.h}px;display:block;box-sizing:content-box;background:var(--stage);padding:8px;border-radius:4px`;td.append(o.c)};
 const hex=(tr,bad)=>{for(const o of[1,0]){const c=el('canvas',{width:104,height:64}),g=c.getContext('2d');g.scale(2,2);if(o){g.strokeStyle=bad?'#c9442a':'#f3e6cc';g.lineWidth=1.5;g.beginPath();[[26,8],[42,12],[42,20],[26,24],[10,20],[10,12]].forEach((p,i)=>g[i?'lineTo':'moveTo'](...p));g.closePath();g.stroke()}else{if(!pics.msef000)return cell(tr,null);g.imageSmoothingEnabled=false;g.drawImage(pics.msef000,10,8)}if(bad){g.strokeStyle='#d8482b';g.lineWidth=2.4;g.beginPath();g.moveTo(20,13);g.lineTo(32,19);g.moveTo(20,19);g.lineTo(32,13);g.stroke()}cell(tr,{c,w:52,h:32})}};
 const h0=world.find(e=>/intrface[\\/]msef000\.frm$/.test(e.name));if(h0)try{pics.msef000=raw(await read(h0.file,h0))}catch{}
 for(const[id,n,w]of[...CU.slice(0,1),[0,'Идти','Клавиша 2 или правая кнопка. Указателя нет, только гекс на земле'],[-1,'Сюда нельзя','То же, но пройти нельзя: стена, предмет, занятый гекс. Крестик в колонке «Оригинал» нарисован на этой странице'],...CU.slice(1)]){const tr=el('tr',{},tb);el('td',{textContent:n},tr);if(id<1)hex(tr,id<0);else{cell(tr,DWCur.ours(id,2));cell(tr,DWCur.theirs(id,2,n=>pics[n]||null))}el('td',{textContent:w},tr);const t=el('td',{},tr);if(id>0)for(const own of[1,0]){const o=own?DWCur.ours(id,1):DWCur.theirs(id,1,n=>pics[n]||null);if(!o)continue;const d=el('span',{textContent:own?'наш':'оригинал'},t);d.style.cssText=`display:inline-block;padding:9px 12px;margin:2px 6px 2px 0;background:var(--stage);color:#2b241c;border-radius:4px;cursor:url("${o.c.toDataURL()}") ${o.x} ${o.y}, default`}}
 for(const[n,F,w]of MORE){const tr=el('tr',{},tb);el('td',{textContent:n},tr);el('td',{textContent:'пока нет',className:'bad'},tr);const have=F.filter(f=>pics[f]);if(!have.length)cell(tr,null);else{const box=el('div',{className:'row'},el('td',{},tr));box.style.cssText='margin:0;padding:8px;background:var(--stage);border-radius:4px;width:max-content;max-width:216px';for(const f of have){const p=pics[f],c=el('canvas',{width:p.width,height:p.height},box);c.getContext('2d').drawImage(p,0,0)}}el('td',{textContent:w},tr);const t=el('td',{},tr);if(F.length===1&&have.length){const p=pics[F[0]],mid=F[0]==='crossuse',d=el('span',{textContent:'оригинал'},t);d.style.cssText=`display:inline-block;padding:9px 12px;margin:2px 0;background:var(--stage);color:#2b241c;border-radius:4px;cursor:url("${p.toDataURL()}") ${mid?10:0} ${mid?10:0}, default`}}}
function raw(b){const v=new DataView(b),p=62+v.getUint32(34),w=v.getUint16(p),h=v.getUint16(p+2),px=new Uint8Array(b),c=el('canvas',{width:w,height:h}),x=c.getContext('2d'),im=x.createImageData(w,h);for(let i=0;i<w*h;i++){const k=px[p+12+i];if(k){im.data.set(PAL.subarray(k*4,k*4+3),i*4);im.data[i*4+3]=255}}x.putImageData(im,0,0);return c}
const SN=[['shot','Выстрел'],['punch','Удар кулаком'],['load','Перезарядка'],['empty','Патроны кончились'],['hurtman','Человек ранен'],['dieman','Человек погиб'],['sting20','Удар маленького скорпиона'],['hurt20','Маленький скорпион ранен'],['die20','Маленький скорпион погиб'],['sting21','Удар большого скорпиона'],['hurt21','Большой скорпион ранен'],['die21','Большой скорпион погиб'],['open','Сундук открылся'],['close','Сундук закрылся'],['take','Вещь взята'],['beer','Пиво'],['button','Кнопка'],['wind','Ветер, иногда сам по себе']];
let sfx=new Map,playing=null;const tone=(n,box)=>{const b=el('button',{textContent:n},box);b.onclick=async()=>{const e=sfx.get(n);if(!e)return;try{playing?.stop()}catch{}try{playing=DWSnd.one(await read(e.file,e),n)}catch(x){$('sc').textContent='Не играет: '+x.message}}};
function sounds(){const on=sfx.size>0;$('sw').hidden=!on;$('sm').textContent=on?'Нажми на имя, чтобы услышать. Эти звуки игра берёт из твоего файла. Шагов в списке нет: в оригинале их тоже нет.':'Нужен файл fo_sound.zip: добавь его кнопкой «Добавить архивы» вверху.';if(!on)return;const g=$('sg');g.textContent='';for(const[k,t]of SN){const tr=el('tr',{},g);el('td',{textContent:t},tr);const td=el('td',{},tr),r=el('div',{className:'row'},td);r.style.margin=0;for(const n of DWSnd.FILES[k])if(sfx.has(n))tone(n,r)}find()}
function find(){const q=$('sf').value.trim().toLowerCase(),L=[...sfx.keys()].filter(n=>n.includes(q)).sort();$('sc').textContent=`Найдено ${L.length}`+(L.length>60?', показаны первые 60':'');$('sl').textContent='';L.slice(0,60).forEach(n=>tone(n,$('sl')))}$('sf').oninput=find;
const CTL=[['Клик по земле','Идти','Идти'],['Двойной клик','Бежать','Бежать'],['Shift и клик','Бежать','Бежать'],['Держать Shift над гексом','Ничего не показывает','Число шагов до гекса'],['Держать Alt над гексом','Число шагов до гекса, не очки действия','Ничего не показывает'],['Правая кнопка','Следующий курсор: обычный, идти, атака','Следующий курсор'],['Колесо','Приблизить и отдалить','Приблизить и отдалить'],['Цена шага','Бесплатно','Бесплатно в реальном времени'],['Цена бега','0,33 очка действия за гекс, всего очков 10','Бесплатно в реальном времени']];
for(const[a,b,c]of CTL){const tr=el('tr',{},$('cl'));el('td',{},tr).append(el('b',{textContent:a}));el('td',{textContent:b},tr);el('td',{textContent:c},tr)}
const KEYS=[["Правая кнопка, M","Следующий курсор",1,"+"],["A","Курсор атаки",1,"+"],["B","Сменить оружие в руках",0,"+Пистолет или кулаки"],["N","Режим оружия: обычный, прицельный, перезарядка",1,"+Только обычный и прицельный"],["G","Поднять то, что под ногами",0,"+Обыскать ближайшее тело или сундук"],["I","Инвентарь",1,"+"],["Home","Камера к герою",1,"+И пробел тоже"],["Стрелки, край экрана","Двигать карту",1,"+"],["Колесо, PageUp, PageDown, Z","Приблизить и отдалить",1,"+"],["< и >","Повернуться на месте",1,"+"],["Esc","Снять курсор атаки, закрыть окно, меню",1,"+Вместо меню список клавиш"],["F1","Справка",1,"+Список клавиш"],["F4","Поле чата",0,"+И Enter"],["F6","Имена игроков",0,"+"],["F8","Прокрутка у края экрана",1,"+"],["F11","Полный экран",1,"+"],["Ctrl и + или −","Громкость звука",1,"+Если добавлен fo_sound.zip"],["5","Первая помощь",1,"+Перевязка бинтом"],["1, H","Красться",1,"-Пока 1, 2, 3 выбирают курсор"],["2, 3, 4, 6, 7, 8","Взлом, кража, ловушки, доктор, наука, ремонт",1,"-Нет навыков"],["C","Персонаж",1,"-"],["P","Пип-бой",1,"-"],["F","Сборка предметов",1,"-"],["S","Панель навыков",1,"-"],["O","Меню",1,"-Есть Esc"],["/","Игровое время",1,"-Времени суток нет"],["Tab","Следующее поле ввода",1,"-Полей пока нет"],["Shift и + или −","Громкость музыки",1,"-Музыки нет"],["F12","Свернуть окно",1,"-Делает компьютер"],["F2, F3","Сохранить лог, снимок экрана",0,"-Делает компьютер"],["F5","Большое окно сообщений",0,"-"],["T","Нет в справке. В коде: группы на карте мира",1,"+Забрать всё из окна"],["R","Нет такой, перезарядка кнопкой",2,"+Перезарядить"],["Shift","В справке нет. В коде: бег и число шагов до гекса",1,"+Бег, пока держишь"],["Alt","Нет такой",2,"+Число шагов до гекса"]];
for(const[k,a,c,b]of KEYS){const tr=el('tr',{},$('kt'));el('td',{},tr).append(el('b',{textContent:k}));el('td',{textContent:a},tr);el('td',{innerHTML:c===2?'':c?'<span class="ok">Работает</span>':'<span class="bad">Отключено</span>'},tr);el('td',{innerHTML:(b[0]==='+'?'<span class="ok">Есть</span>':'<span class="bad">Пока нет</span>')+(b.length>1?'. '+b.slice(1):'')},tr)}
/* archives */
const st=$('st'),kept=()=>{$('mm').hidden=!had.size;$('mt').textContent='Запомнены в этом браузере: '+[...had].join(', ')+'.'};
$('fg').onclick=async()=>{try{await KEEP.tx('readwrite',s=>s.clear())}catch{}location.reload()};
async function take(files,save){const err=[];st.textContent='Читаю…';for(const f of files){try{const L=f.entries||await(/\.zip$/i.test(f.name)?zip(f):dat(f));let n=0;for(const e of L){const m=e.name.match(/critters[\\/]([a-z0-9]{6})([a-z]{2})\.fr([m0-5])$/);e.file=f;if(m){const q=(db[m[1]]??={}),p=m[3]==='m'?0:+m[3];(q[m[2]]??=[])[p]=e;n++}else if(/art[\\/][^\\/]+[\\/][^\\/]+\.frm$/.test(e.name)&&!/critters/.test(e.name)){const k=world.findIndex(w=>w.name===e.name);k<0?world.push(e):world[k]=e;n++}else{const m=e.name.match(/sfx[\\/]([^\\/]+)\.acm$/);if(m){sfx.set(m[1],e);n++}}}
  if(!n){err.push(f.name+': картинок и звуков Fallout внутри нет');continue}const key=f.name.replace(/ \(\d+\)(?=\.)/,'');if(save){try{await KEEP.tx('readwrite',s=>s.put(f,key));had.add(key)}catch{err.push(f.name+': открыт, но браузер не смог его запомнить')}}else if(!f.entries)had.add(key)}catch(x){err.push(f.name+': '+x.message)}}
 for(const n in db)for(const k in db[n])db[n][k]=db[n][k].filter(Boolean);kept();gallery(null,world);cursors();sounds();origs();await show();const miss=[...new Set(CH.map(c=>c.o))].filter(o=>!db[o]);st.textContent=err.join('. ')+(Object.keys(db).length&&miss.length?` Не хватает файлов для: ${miss.map(o=>name[o]?.[1]||o).join(', ').toLowerCase()}. Они в архивах n и m.`:'')}
$('fi').onchange=async e=>{const L=[...e.target.files];try{navigator.storage?.persist?.()}catch{}await take(L,true);e.target.value=''};
origs();sizes();cursors();show();
</script><script src="remote.js"></script></body></html>