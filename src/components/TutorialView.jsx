/*
 * Copyright (c) 2026 2259top-wq
 * All Rights Reserved.
 *
 * This software is the confidential and proprietary information of 2259top-wq.
 * You shall not disclose such Confidential Information and shall use it only in
 * accordance with the terms of the license agreement you entered into with 2259top-wq.
 */

import React, { useState } from 'react';

export default function TutorialView() {
  const [activeSection, setActiveSection] = useState('history');

  const sections = [
    { id: 'history', label: '1. 甇瑕皞??????詻? },
    { id: 'philosophy', label: '2. ?文?之????摮? },
    { id: 'math', label: '3. ??憭拇?摮貉? ASC/MC 銝??砍?' },
    { id: 'houses', label: '4. 摰桐???撟曆?摮?(Equal / Porphyry)' }
  ];

  const handleScrollTo = (id) => {
    setActiveSection(id);
    const element = document.getElementById(`sec-${id}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="chart-layout" style={{ position: 'relative' }}>
      {/* Sidebar Navigation */}
      <div className="chart-wheel-container" style={{ top: '6rem', alignSelf: 'start', zIndex: 10 }}>
        <div className="glass-card" style={{ width: '100%', maxWidth: '300px', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <h3 style={{ fontFamily: 'var(--font-serif)', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.5rem', marginBottom: '0.8rem', color: 'var(--neon-gold)' }}>
            ?憭抒雇
          </h3>
          {sections.map(sec => (
            <button
              key={sec.id}
              onClick={() => handleScrollTo(sec.id)}
              className="nav-btn"
              style={{
                textAlign: 'left',
                width: '100%',
                borderRadius: '8px',
                padding: '0.6rem 1rem',
                fontSize: '0.85rem',
                background: activeSection === sec.id ? 'var(--panel-glass-hover)' : 'transparent',
                borderColor: activeSection === sec.id ? 'var(--border-glass-active)' : 'transparent',
                color: activeSection === sec.id ? 'var(--neon-cyan)' : 'var(--text-secondary)'
              }}
            >
              {sec.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Text Content */}
      <div className="chart-report-container" style={{ maxWidth: '850px' }}>
        {/* Section 1 */}
        <section id="sec-history" className="glass-card" style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--neon-gold)', marginBottom: '1.2rem', fontSize: '1.8rem' }}>
            銝??镼踵???銋風?脫?瘚??????詻?
          </h2>
          <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)', marginBottom: '1rem', textIndent: '2em' }}>
            镼踵???銵?Western Astrology嚗?甇瑕?窗?航蕭皞航镼踹???僑蝢揣銝?蝐喃?嚗esopotamia嚗像???拇眾瘚?????
            ?文毀瘥思犖???瑟???蝛箄?皜穿?撱箇?鈭??拍???摰嗥?憭抵情?郎蝟餌絞???其誑?葫????噙雿鞊??剖???
            ?刻?瘜Ｘ撣??撘蛛?撌湔??怎???????敹萄?亙???撣?嚗蒂?刻正????蝝撣???隞??Hellenistic period嚗?甇瑚?????
            敶Ｘ?鈭誑?犖?箇??嚗atal Horoscope嚗?詨??隞????敶Ｕ?
          </p>
          <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)', marginBottom: '1rem', textIndent: '2em' }}>
            镼踹?鈭?蝝嚗?瘣餃??鈭風撅勗之皜舐??之憭拇?摮詨振?摮詨振**?????純瑟???嚗laudius Ptolemaeus嚗?*嚗神銝???蝣???雿????詻?Tetrabiblos嚗??箝??冽????
            ??撖???銝哨?擐活撠??憭噸??飛摰?閫撘??摮賂?閰血?撠???敺楞銵蕙靽∩葉??箔?嚗??園??啣?蝢拍銝??箸?予擃撒撠??拍??扯釭撠?憓?蔣?踴?蝬??芰蝘飛??
          </p>
          <div style={{ borderLeft: '3px solid var(--neon-cyan)', paddingLeft: '1rem', margin: '1.5rem 0', color: 'var(--text-muted)', fontStyle: 'italic', fontSize: '0.9rem' }}>
            ?予擃誑?嗆鞈芸?蝛箸除?賢?敶梢嚗銋??冽?啁?銝????抬?銝行?蝯耦憛犖憿?頨恍?瘞?釭??敺萸????????詻洵銝?溘瑞洵銝蝡?
          </div>
          <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)', textIndent: '2em' }}>
            ?????詻絞?港?銵?摰風???悅雿雿?靽?撣???賊?蝟鳴??箏?銝?摩???葉銝?甇散?文???儔??摰????舀??隢蝷?
          </p>
        </section>

        {/* Section 2 */}
        <section id="sec-philosophy" className="glass-card" style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--neon-gold)', marginBottom: '1.2rem', fontSize: '1.8rem' }}>
            鈭??文?之????摮詨??
          </h2>
          <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)', marginBottom: '1rem', textIndent: '2em' }}>
            ??撖?詨????詨??脣飛嚗?頞單?文??鞈芾?銝剔???蝔桀?祉?鞈芥?**?梧?Heat嚗?嚗oisture嚗嚗old嚗嗾嚗ryness嚗?*??
            憭拚??????湧?蝔桀???啁?憭扳除銝剔????瘛瑕?嚗脰耦??憭批?蝝?Four Elements嚗?
          </p>
          <div className="astro-table-wrapper" style={{ margin: '1.5rem 0' }}>
            <table className="astro-table">
              <thead>
                <tr>
                  <th>??</th>
                  <th>?寡釭蝯?</th>
                  <th>隞?”?漣</th>
                  <th>敹?隤踵?/th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ color: 'var(--neon-gold)', fontWeight: 'bold' }}>? ?怨情 (Fire)</td>
                  <td>??+ 銋?(Hot & Dry)</td>
                  <td>?賜?摨扼?摮漣???漣</td>
                  <td>銝餃???憿胯噩?交扼??萇移蟡?/td>
                </tr>
                <tr>
                  <td style={{ color: 'var(--neon-green)', fontWeight: 'bold' }}>? ?情 (Earth)</td>
                  <td>??+ 銋?(Cold & Dry)</td>
                  <td>??摨扼?憟喳漣?蝢臬漣</td>
                  <td>?祕?鞈芸??帘?乓?瑽?</td>
                </tr>
                <tr>
                  <td style={{ color: 'var(--neon-cyan)', fontWeight: 'bold' }}>? 憸刻情 (Air)</td>
                  <td>??+ 瞈?(Hot & Moist)</td>
                  <td>??摨扼予蝘文漣?偌?嗅漣</td>
                  <td>敹瘚????冗鈭扎??找蜓蝢?/td>
                </tr>
                <tr>
                  <td style={{ color: 'var(--neon-purple)', fontWeight: 'bold' }}>? 瘞渲情 (Water)</td>
                  <td>??+ 瞈?(Cold & Moist)</td>
                  <td>撌刻摨扼予?漣??擳漣</td>
                  <td>?扼????楛撅斗?霅???霅?/td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)', textIndent: '2em' }}>
            銵??鞈芯漲?望迨摰儔嚗?憒?**憭芷**隞?”蝯???嗾???瑟?皛????潭偌????嚗?*?漁**???怒?????批?啁??蔭瘙?憭??脫偌??
            ??摮貊?閫???祈釭銝???銝剛?????摰桐???怎?鞈芰??貊??詨??????嚗??函?銝?犖?除鞈迎?Temperament嚗像銵～?
          </p>
        </section>

        {/* Section 3 */}
        <section id="sec-math" className="glass-card" style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--neon-gold)', marginBottom: '1.2rem', fontSize: '1.8rem' }}>
            銝???憭拇?摮貉? ASC / MC ?銝?摮賊?蝞?
          </h2>
          <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)', marginBottom: '1rem', textIndent: '2em' }}>
            ?文???移蝣箏漲?捱?澆予??璅頂?移蝣箄??????支蜓閬**暺???蝟鳴?Ecliptic Coordinate System嚗?*銝剝脰?嚗?
            ?嗅皞?箏??憭芷?祈????嚗?摨西?亙?暺?Aries 0簞嚗絲蝞?
          </p>
          
          <h3 style={{ color: 'var(--text-primary)', margin: '1rem 0 0.5rem 0', fontSize: '1.1rem' }}>
            1. 暺竣鈭方??革撌?(Obliquity & Precession)
          </h3>
          <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)', marginBottom: '1rem', textIndent: '2em' }}>
            ?望?啁??芾?頠貊??脣?嚗recession嚗?憭拍?韏日?????鈭日?嚗??嚗?撟渲正蝘餌? 50.3 閫???
            镼踵???銝餉??∠**?飛暺?嚗ropical Zodiac嚗?*嚗誑?亙?暺??粹??洵銝摨西絲暺????啣漲???∠??????Sidereal Zodiac嚗???
            暺竣鈭方?嚗?\varepsilon$嚗??蝺拇瞍宏嚗?? Laskar (1986) 瞍?瘜?敺?
          </p>
          <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px', fontFamily: 'monospace', fontSize: '0.9rem', color: 'var(--neon-cyan)', margin: '1rem 0' }}>
            T = (JD - 2451545.0) / 36525.0 <br />
            庰 = 23.4392911 - (46.8150 * T + 0.00059 * T^2 - 0.001813 * T^3) / 3600
          </div>

          <h3 style={{ color: 'var(--text-primary)', margin: '1rem 0 0.5rem 0', fontSize: '1.1rem' }}>
            2. 銝剖予 (MC) 閮??砍?
          </h3>
          <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)', marginBottom: '1rem', textIndent: '2em' }}>
            銝剖予嚗idheaven, MC嚗?嗅摮???暺?鈭文?典??孵撟喟?銋????暺?蝬漲嚗蓓MC嚗?瘙箸?唳????LST嚗???韏斤?嚗AMC嚗?
          </p>
          <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1.2rem', borderRadius: '8px', fontFamily: 'monospace', fontSize: '0.95rem', color: 'var(--neon-cyan)', margin: '1rem 0', textAlign: 'center' }}>
            tan(弇_MC) = tan(RAMC) / cos(庰) <br />
            弇_MC = atan2(sin(RAMC), cos(RAMC) * cos(庰))
          </div>

          <h3 style={{ color: 'var(--text-primary)', margin: '1rem 0 0.5rem 0', fontSize: '1.1rem' }}>
            3. 銝?暺?(ASC) 閮??砍?
          </h3>
          <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)', marginBottom: '1rem', textIndent: '2em' }}>
            銝?暺?Ascendant, ASC嚗?望?啣像??暺??漱暺???皜祈?楝摨佗?$\phi$嚗?撘瑞?敶梢嚗?蝞撘?銝?摮訾??脩??蔣嚗?
          </p>
          <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1.2rem', borderRadius: '8px', fontFamily: 'monospace', fontSize: '0.95rem', color: 'var(--neon-cyan)', margin: '1rem 0', textAlign: 'center' }}>
            y = cos(RAMC) <br />
            x = -(sin(RAMC) * cos(庰) + tan(?) * sin(庰)) <br />
            弇_ASC = atan2(y, x)
          </div>
          <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)', textIndent: '2em' }}>
            ?嗡葉嚗蝺典神隞?Ⅳ??敹?雿輻 `Math.atan2(y, x)` 隞乩噶?芸??拇??典??嚗?簞 ??360簞嚗?鞊⊿??文?嚗蝭隞仿?迤??銝??賣?Ｙ???蝢拇折隤扎?
          </p>
        </section>

        {/* Section 4 */}
        <section id="sec-houses" className="glass-card">
          <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--neon-gold)', marginBottom: '1.2rem', fontSize: '1.8rem' }}>
            ??摰桐???撟曆?摮?(Equal / Porphyry / Placidus)
          </h2>
          <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)', marginBottom: '1rem', textIndent: '2em' }}>
            ???憭拙悅雿?Houses嚗誨銵典犖?其?靽?瘣颱葉???擃??悅雿?????拙之憿?
          </p>
          <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)', marginBottom: '1rem', textIndent: '2em' }}>
            **1. 蝑悅??(Equal House System)**嚗?br />
            ??方?摰桐???瘜?銝??銝?暺?ASC嚗???蝬漲雿蝚砌?摰株絲暺?甇文?瘥? 30 摨阡?摨??銝?悅雿撟曆?摮豢?蝢拙?潔?霅???瘣餃悅雿???暺?撘折嚗???璆萄璆菟?蝺臬漲嚗atitude extremes嚗??貉?撟脫??
          </p>
          <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)', marginBottom: '1rem', textIndent: '2em' }}>
            **2. 瘜Ｚ? (Porphyry House System)**嚗?br />
            ?梯正??銝??唳???銝餌儔?脣飛摰嗆郭?脤?嚗orphyry嚗??箝???摩?臬?瘙 ASC ??MC ????摨血榆嚗?閰脰情??Quadrant嚗暺?銝脰?銝???
            ?蝙敺?MC ?啣末?賣蝚砍?摰桃?摰桅嚗SC ?賣蝚砌?摰桀悅?哨?IC ?賣蝚砍?摰桀悅?准?
          </p>
          <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)', textIndent: '2em' }}>
            **3. ?格?镼踹漲??(Placidus House System)**嚗?br />
            ?曆誨???銝餅?????摰桐??嗚??箸????撟曆?????撠予擃??絲嚗撟喳?嚗?菟?銝剖予嚗???嚗??憫????嚗iurnal Semi-Arc嚗脰?銝???
            甇斤頂蝯梯蝝啁溶??銵??其????雁摨虫?????雿璆萄擃楝摨血?嚗?憒憡??????箏云?賣偶銝?韏瑟?瘞訾??賭??仃??
          </p>
        </section>
      </div>
    </div>
  );
}
