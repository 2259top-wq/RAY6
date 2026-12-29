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
 if(window.gsap)gsap.from("#wheel",{rotate:-24,opacity:0,scale:.92,duration:1.6,ease:"power3.out"});
}
function big3HTML(c){
 const sun=c.pts[0],moon=c.pts[1];
 const card=(t,sym,lon,desc)=>`<div class="card"><div class="sym">${sym}</div><h3>${t}</h3><div class="sign">${signOf(lon)[0]}座</div><p>${signOf(lon)[2]}象・${signOf(lon)[3]}星座，落點 ${degIn(lon)}°</p><p>${desc}</p></div>`;
 return card("太陽星座","☉",sun.lon,"核心自我與人生方向，別人最容易先認識的那一面。")
 +card("上升星座","↑",c.asc,"出生當下東方地平線升起的星座，影響第一印象與處世姿態。需出生時間準確才可靠。")
 +card("月亮星座","☽",moon.lon,"情緒需求與安全感來源，私下最真實的反應模式。");
}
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
