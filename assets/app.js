const SIGNS=[["牡羊","♈","火","開創"],["金牛","♉","土","固定"],["雙子","♊","風","變動"],["巨蟹","♋","水","開創"],["獅子","♌","火","固定"],["處女","♍","土","變動"],["天秤","♎","風","開創"],["天蠍","♏","水","固定"],["射手","♐","火","變動"],["摩羯","♑","土","開創"],["水瓶","♒","風","固定"],["雙魚","♓","水","變動"]];
const BODIES=[["太陽","☉","Sun"],["月亮","☽","Moon"],["水星","☿","Mercury"],["金星","♀","Venus"],["火星","♂","Mars"],["木星","♃","Jupiter"],["土星","♄","Saturn"],["天王星","♅","Uranus"],["海王星","♆","Neptune"],["冥王星","♇","Pluto"]];
const norm=d=>((d%360)+360)%360;
const signOf=lon=>SIGNS[Math.floor(norm(lon)/30)];
const degIn=lon=>(norm(lon)%30).toFixed(1);
function planetLon(body,date){
 if(body==="Sun")return Astronomy.SunPosition(date).elon;
 if(body==="Moon")return Astronomy.EclipticGeoMoon(date).lon;
 return Astronomy.Ecliptic(Astronomy.GeoVector(Astronomy.Body[body],date,true)).elon;
}
function ascMc(date,lat,lon){
 const lst=norm(Astronomy.SiderealTime(date)*15+lon)*Math.PI/180;
 const eps=23.4393*Math.PI/180,phi=lat*Math.PI/180;
 let asc=Math.atan2(Math.cos(lst),-(Math.sin(lst)*Math.cos(eps)+Math.tan(phi)*Math.sin(eps)))*180/Math.PI;
 let mc=Math.atan2(Math.tan(lst),Math.cos(eps))*180/Math.PI;
 mc=norm(mc); const lstDeg=norm(lst*180/Math.PI);
 if(Math.abs(((mc-lstDeg+540)%360)-180)>90)mc=norm(mc+180);
 return{asc:norm(asc),mc};
}
function chart(date,lat,lon){
 const pts=BODIES.map(([n,s,b])=>({name:n,sym:s,lon:norm(planetLon(b,date))}));
 const{asc,mc}=ascMc(date,lat,lon);
 return{pts,asc,mc};
}
function drawWheel(el,c){
 const R=260,C=280;let h=`<svg id="wheel" viewBox="0 0 560 560" role="img" aria-label="星盤輪圖">`;
 h+=`<circle cx="${C}" cy="${C}" r="${R}" fill="#0a0f20" stroke="#d4af5f"/><circle cx="${C}" cy="${C}" r="${R-46}" fill="none" stroke="rgba(212,175,95,.4)"/><circle cx="${C}" cy="${C}" r="${R-120}" fill="none" stroke="rgba(212,175,95,.25)"/>`;
 const pos=(lon,r)=>{const a=(180-(lon-c.asc))*Math.PI/180;return[C+r*Math.cos(a),C-r*Math.sin(a)]};
 for(let i=0;i<12;i++){const lon=i*30;const[x1,y1]=pos(lon,R),[x2,y2]=pos(lon,R-46);const[tx,ty]=pos(lon+15,R-24);
  h+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="rgba(212,175,95,.5)"/><text x="${tx}" y="${ty+7}" fill="#f0d48a" font-size="21" text-anchor="middle">${SIGNS[i][1]}</text>`;}
 // aspects
 const asp=[[0,"#d4af5f"],[60,"#7fb069"],[90,"#c8553d"],[120,"#5f8dd3"],[180,"#c8553d"]];
 for(let i=0;i<c.pts.length;i++)for(let j=i+1;j<c.pts.length;j++){
  let d=Math.abs(c.pts[i].lon-c.pts[j].lon);d=Math.min(d,360-d);
  for(const[a,col]of asp)if(Math.abs(d-a)<5){const[x1,y1]=pos(c.pts[i].lon,R-125),[x2,y2]=pos(c.pts[j].lon,R-125);
   h+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-opacity=".45"/>`;break;}}
 for(const p of c.pts){const[x,y]=pos(p.lon,R-82);
  h+=`<circle cx="${x}" cy="${y}" r="15" fill="#141b33" stroke="#d4af5f"/><text x="${x}" y="${y+6}" fill="#f2ead8" font-size="16" text-anchor="middle">${p.sym}</text>`;}
 const[ax,ay]=pos(c.asc,R+2);h+=`<text x="${ax}" y="${ay}" fill="#f0d48a" font-size="15" font-weight="bold">ASC</text>`;
 h+=`<text x="${C}" y="${C+6}" fill="#a9b0c4" font-size="15" text-anchor="middle">星軌之鏡</text></svg>`;
 el.innerHTML=h;
 if(window.gsap)gsap.from("#wheel",{rotate:-12,scale:.96,duration:1.2,ease:"power3.out",clearProps:"transform"});
}
const signIdx=lon=>Math.floor(norm(lon)/30);
function readingCard(title,sym,lon,roleIdx,roleNote){
 const i=signIdx(lon),s=SIGNS[i],d=SIGN_DATA[i];
 const rows=[["性格解說",d[roleIdx]],["優勢",d[4]],["盲點",d[5]],["感情",d[6]],["事業",d[7]],["財運",d[8]],["人際",d[9]],["健康提醒（娛樂參考）",d[10]],["與其他星座互動","合拍："+d[14]+"座。課題："+d[15]]];
 return `<article class="card read-card"><div class="sym">${sym}</div><h3>${title}</h3><div class="sign">${s[0]}座 ${s[1]}</div>
 <p class="meta">${s[2]}象・${s[3]}星座｜落點 ${degIn(lon)}°｜關鍵詞：${d[0]}</p><p class="meta">${roleNote}</p>
 <div class="lucky"><span>幸運色 ${d[11]}</span><span>幸運數字 ${d[12]}</span><span>方位 ${d[13]}</span></div>
 ${rows.map(r=>`<div class="read-row"><h4>${r[0]}</h4><p>${r[1]}</p></div>`).join("")}</article>`;
}
function big3HTML(c){
 return `<div class="big3">`
 +readingCard("太陽星座","☉",c.pts[0].lon,1,"核心自我與人生方向，別人最容易先認識的那一面。")
 +readingCard("上升星座","↑",c.asc,2,"出生當下東方地平線升起的星座，影響第一印象與處世姿態。需出生時間準確才可靠，時間不準請勿當真。")
 +readingCard("月亮星座","☽",c.pts[1].lon,3,"情緒需求與安全感來源，私下最真實的反應模式。")
 +`</div><p class="note">三大星座合看：太陽是你想成為的樣子，上升是別人先看到的你，月亮是私下真正的你。三者元素不同時，性格會有多層次，這正是星盤比單看太陽星座準的原因。以下解讀為傳統占星概括，僅供娛樂參考。</p>`;
}
function houseOf(lon,asc){return ((signIdx(lon)-signIdx(asc)+12)%12)+1}
function planetHTML(c){
 let h=`<h3 class="sec-title">十大天體逐顆解說</h3><p class="sub">每顆行星管一個人生領域，落入的星座決定它用什麼風格運作，落入的宮位決定它在哪個舞台發揮。</p><div class="grid read-grid">`;
 for(const p of c.pts){const i=signIdx(p.lon),s=SIGNS[i],d=SIGN_DATA[i],pd=PLANET_DATA[p.name],ho=houseOf(p.lon,c.asc),hd=HOUSE_DATA[ho-1];
  h+=`<article class="card"><div class="sym">${p.sym}</div><h3>${p.name}在${s[0]}座・第${ho}宮</h3>
  <p class="meta">${degIn(p.lon)}°｜${s[2]}象｜${hd[0]}（${hd[1]}）</p>
  <p>${p.name}管的是${pd[0]}。落在${s[0]}座，你會用「${d[0]}」的風格來${pd[1]}：順的時候展現${pd[2]}，卡住的時候要留意${pd[3]}。</p>
  <p>落在第${ho}宮${hd[0]}，這個領域是它主要發揮的舞台——${hd[2]}</p></article>`;}
 return h+`</div>`;
}
function housesHTML(c){
 let h=`<h3 class="sec-title">十二宮位一覽（整宮制）</h3><p class="sub">以上升星座為第一宮，依序排十二宮。宮內有行星的宮位，是你人生戲份較重的舞台；空宮不代表不好，只是戲份較輕。</p><div class="grid">`;
 for(let i=0;i<12;i++){const s=SIGNS[(signIdx(c.asc)+i)%12];const inside=c.pts.filter(p=>houseOf(p.lon,c.asc)===i+1).map(p=>p.sym+p.name).join("、")||"（空宮）";
  h+=`<div class="card"><h3>第${i+1}宮 ${HOUSE_DATA[i][0]}</h3><p class="meta">${s[0]}座 ${s[1]}｜${HOUSE_DATA[i][1]}</p><p>${HOUSE_DATA[i][2]}</p><p><b>宮內行星：</b>${inside}</p></div>`;}
 return h+`</div>`;
}
function aspectsList(ptsA,ptsB,orb){
 const out=[];
 for(const p of ptsA)for(const q of ptsB){if(ptsA===ptsB&&ptsA.indexOf(p)>=ptsB.indexOf(q))continue;
  let d=Math.abs(p.lon-q.lon);d=Math.min(d,360-d);
  for(const a of[0,60,90,120,180])if(Math.abs(d-a)<orb){out.push({p,q,a,dev:Math.abs(d-a)});break;}}
 return out.sort((x,y)=>x.dev-y.dev);
}
function aspectsHTML(c){
 const list=aspectsList(c.pts,c.pts,6);
 let h=`<h3 class="sec-title">本命相位解讀</h3><p class="sub">相位是行星之間的角度，代表內在力量如何合作或拉扯。容許度6度內，共${list.length}個主要相位，依緊密程度排序。</p>`;
 if(!list.length)return h+`<p class="note">6度內無主要相位，性格各面向相對獨立。</p>`;
 h+=`<div class="grid read-grid">`;
 for(const it of list){const ad=ASPECT_DATA[it.a];
  h+=`<article class="card"><h3>${it.p.sym}${it.p.name} ${ad[0]} ${it.q.sym}${it.q.name}</h3>
  <p class="meta">${it.a}°｜${ad[1]}｜偏差 ${it.dev.toFixed(1)}°</p>
  <p>${ad[2]}</p><p>${it.p.name}（${PLANET_DATA[it.p.name][0]}）與${it.q.name}（${PLANET_DATA[it.q.name][0]}）${it.a===90||it.a===180?"互相拉扯時，先處理情緒再處理事情，衝突會變成成長的燃料。":"合作順暢時，是你天生的助力，記得主動運用，不要讓天賦閒置。"}</p></article>`;}
 return h+`</div>`;
}
function fullReadingHTML(c){return big3HTML(c)+planetHTML(c)+housesHTML(c)+aspectsHTML(c)}
function tableHTML(c){
 let h=`<table><tr><th>天體</th><th>星座</th><th>度數</th><th>元素</th></tr>`;
 for(const p of c.pts)h+=`<tr><td>${p.sym} ${p.name}</td><td>${signOf(p.lon)[0]}座</td><td>${degIn(p.lon)}°</td><td>${signOf(p.lon)[2]}</td></tr>`;
 h+=`<tr><td>↑ 上升</td><td>${signOf(c.asc)[0]}座</td><td>${degIn(c.asc)}°</td><td>${signOf(c.asc)[2]}</td></tr>`;
 h+=`<tr><td>MC 天頂</td><td>${signOf(c.mc)[0]}座</td><td>${degIn(c.mc)}°</td><td>${signOf(c.mc)[2]}</td></tr></table>`;
 return h;
}
const CITIES=[["台北",25.03,121.56],["新北板橋",25.01,121.46],["桃園",24.99,121.30],["台中",24.14,120.68],["台南",22.99,120.21],["高雄",22.62,120.31],["基隆",25.13,121.74],["新竹",24.80,120.97],["嘉義",23.48,120.45],["宜蘭",24.70,121.75],["花蓮",23.97,121.60],["台東",22.76,121.14],["香港",22.32,114.17],["上海",31.23,121.47],["北京",39.90,116.40],["東京",35.68,139.69],["首爾",37.57,126.98],["新加坡",1.35,103.82]];
function fillCities(sel){sel.innerHTML=CITIES.map((c,i)=>`<option value="${i}">${c[0]}</option>`).join("")}
function readBirth(prefix){
 const d=document.getElementById(prefix+"date").value,t=document.getElementById(prefix+"time").value||"12:00";
 const city=CITIES[+document.getElementById(prefix+"city").value];
 if(!d)return null;
 return{date:new Date(d+"T"+t+":00+08:00"),lat:city[1],lon:city[2],city:city[0]};
}

function pairNote(p,q,a){
 const key=[p.name,q.name].sort().join("-");
 const special={
 "月亮-太陽":"太陽與月亮是合盤核心：一方給方向、一方給情緒承接，這組相位決定相處舒不舒服。",
 "金星-火星":"金星與火星是吸引力指標：心動、慾望與浪漫火花多半從這裡來。",
 "月亮-月亮":"兩人的情緒節奏與安全感需求，決定日常相處的溫度。",
 "太陽-太陽":"人生方向與自我認同的互動，合則互相照亮，摩擦則容易爭主導權。",
 "金星-金星":"愛的表達方式與金錢美感觀，決定約會與花錢合不合拍。",
 "火星-火星":"吵架方式與行動節奏，摩擦時最容易擦槍走火的一組。",
 "土星-太陽":"責任與壓力的來源，一方可能覺得被管、被要求，處理好是長久的黏著劑。",
 "月亮-金星":"溫柔與被愛的感受，是關係裡甜味的來源。",
 "水星-水星":"溝通方式合不合拍，聊不聊得來就看這組。"};
 const base=special[key]||`${p.name}（${PLANET_DATA[p.name][0]}）與${q.name}（${PLANET_DATA[q.name][0]}）的互動。`;
 const tone=(a===0||a===60||a===120)?"這組偏順流，相處時自然省力，記得珍惜不要視為理所當然。":"這組偏摩擦，容易在這個主題上起衝突，但也常常是吸引力與成長的來源，關鍵是溝通方式。";
 return base+tone;
}
function synastryHTML(ca,cb){
 const list=aspectsList(ca.pts,cb.pts,6);
 const good=list.filter(x=>[0,60,120].includes(x.a)).length,hard=list.length-good;
 const sunA=signOf(ca.pts[0].lon)[0],moonA=signOf(ca.pts[1].lon)[0],sunB=signOf(cb.pts[0].lon)[0],moonB=signOf(cb.pts[1].lon)[0];
 let h=`<h3 class="sec-title">合盤解讀</h3><p class="sub">順流相位 ${good} 個・摩擦相位 ${hard} 個。順流多代表相處省力，摩擦多代表火花與課題都強——摩擦不等于不合，很多長久關係摩擦相位並不少，重點在怎麼吵、怎麼和好。</p>
 <p class="note">甲方：太陽${sunA}座／月亮${moonA}座／上升${signOf(ca.asc)[0]}座。乙方：太陽${sunB}座／月亮${moonB}座／上升${signOf(cb.asc)[0]}座。先看太陽合不合方向、月亮合不合情緒、金星火星有沒有火花，再看土星有沒有長久的黏著力。</p>`;
 const key=list.filter(x=>["太陽","月亮","金星","火星"].includes(x.p.name)&&["太陽","月亮","金星","火星"].includes(x.q.name));
 if(key.length){h+=`<h3 class="sec-title">關鍵互動（太陽・月亮・金星・火星）</h3><div class="grid read-grid">`;
  for(const it of key)h+=`<article class="card"><h3>甲 ${it.p.sym}${it.p.name} ${ASPECT_DATA[it.a][0]} 乙 ${it.q.sym}${it.q.name}</h3><p class="meta">${ASPECT_DATA[it.a][1]}｜偏差 ${it.dev.toFixed(1)}°</p><p>${pairNote(it.p,it.q,it.a)}</p></article>`;
  h+=`</div>`;}
 h+=`<h3 class="sec-title">全部相位明細</h3><div class="grid read-grid">`;
 for(const it of list)h+=`<article class="card"><h3>甲 ${it.p.sym}${it.p.name}（${signOf(it.p.lon)[0]}）${ASPECT_DATA[it.a][0]} 乙 ${it.q.sym}${it.q.name}（${signOf(it.q.lon)[0]}）</h3><p class="meta">${ASPECT_DATA[it.a][1]}｜偏差 ${it.dev.toFixed(1)}°</p><p>${pairNote(it.p,it.q,it.a)}</p></article>`;
 h+=`</div><p class="note">相處建議：順流相位是你們的潤滑劑，多用它；摩擦相位先約好吵架規則——不翻舊帳、不冷戰超過一天、吵完要和好。星盤看的是傾向，關係好壞看相處。解讀僅供娛樂參考。</p>`;
 return h;
}
function transitHTML(c,natal){
 let h=`<h3 class="sec-title">今日星象解說</h3><p class="sub">行運是「現在天上的行星」走到哪裡。慢行星（木星、土星、天王、海王、冥王）影響以年計，快行星（月亮、水星、金星、火星）影響以天計。</p><div class="grid read-grid">`;
 for(const p of c.pts){const i=signIdx(p.lon),s=SIGNS[i],d=SIGN_DATA[i],pd=PLANET_DATA[p.name];
  h+=`<article class="card"><div class="sym">${p.sym}</div><h3>行運${p.name}在${s[0]}座</h3><p class="meta">${degIn(p.lon)}°｜${s[2]}象</p>
  <p>這段時間，${pd[0]}這個主題會帶著「${d[0]}」的色彩。順勢而為時展現${pd[2]}，逆勢硬撐時容易出現${pd[3]}的狀況。</p></article>`;}
 h+=`</div>`;
 if(natal){const list=aspectsList(c.pts,natal.pts,3);
  h+=`<h3 class="sec-title">行運 × 本命相位（3度內）</h3><p class="sub">行運行星碰到你的本命行星，就是這段時間的重點事件觸發點，共${list.length}個緊密相位。</p>`;
  if(list.length){h+=`<div class="grid read-grid">`;
   for(const it of list)h+=`<article class="card"><h3>行運${it.p.sym}${it.p.name} ${ASPECT_DATA[it.a][0]} 本命${it.q.sym}${it.q.name}</h3><p class="meta">${ASPECT_DATA[it.a][1]}｜偏差 ${it.dev.toFixed(1)}°</p>
   <p>${ASPECT_DATA[it.a][2]}這段時間「${PLANET_DATA[it.q.name][0]}」會被特別觸動：${[0,60,120].includes(it.a)?"是推進計畫、把握機會的好時機，順勢做比等待好。":"容易有壓力與摩擦，先穩住情緒與節奏，重大決定多留一點緩衝，過了高峰再定案。"}</p></article>`;
   h+=`</div>`;}
  else h+=`<p class="note">目前無3度內緊密相位，屬於相對平穩期，適合累積與整理。</p>`;}
 return h+`<p class="note">行運解讀僅供娛樂參考，重大決定請依現實資訊判斷。</p>`;
}
