/*
 * Copyright (c) 2026 2259top-wq
 * All Rights Reserved.
 *
 * This software is the confidential and proprietary information of 2259top-wq.
 * You shall not disclose such Confidential Information and shall use it only in
 * accordance with the terms of the license agreement you entered into with 2259top-wq.
 */

import React, { useState, useEffect } from 'react';
import ChartWheel from './ChartWheel';
import { calculateNatalChart, calculateSynastryAspects, MAJOR_CITIES } from '../utils/astrology';
import { calculateCompatibility, getAspectInterpretation, generateSynastryOracle } from '../utils/interpretations';

export default function SynastryView({ onSaveHistory, loadedItem }) {
  const [formData, setFormData] = useState({
    nameA: '?Ｙ揣?',
    dateA: '2000-01-01',
    timeA: '12:00',
    cityIndexA: '0',
    isManualA: false,
    latA: '25.033',
    lonA: '121.565',
    timezoneA: '8',

    nameB: '?Ｙ揣??',
    dateB: '2002-05-15',
    timeB: '18:30',
    cityIndexB: '5', // Tokyo
    isManualB: false,
    latB: '35.676',
    lonB: '139.650',
    timezoneB: '9',

    houseSystem: 'Porphyry'
  });

  const [chartA, setChartA] = useState(null);
  const [chartB, setChartB] = useState(null);
  const [synastryAspects, setSynastryAspects] = useState([]);
  const [compReport, setCompReport] = useState(null);

  const [activeTab, setActiveTab] = useState('aspects');
  const [hoveredItem, setHoveredItem] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    if (loadedItem && loadedItem.type === 'synastry') {
      const cityIdxA = MAJOR_CITIES.findIndex(c => c.name === loadedItem.cityNameA);
      const cityIdxB = MAJOR_CITIES.findIndex(c => c.name === loadedItem.cityNameB);
      setFormData({
        nameA: loadedItem.name,
        dateA: loadedItem.date,
        timeA: loadedItem.time,
        cityIndexA: cityIdxA >= 0 ? String(cityIdxA) : '0',
        isManualA: cityIdxA < 0,
        latA: String(loadedItem.lat),
        lonA: String(loadedItem.lon),
        timezoneA: String(loadedItem.timezone),

        nameB: loadedItem.nameB,
        dateB: loadedItem.dateB,
        timeB: loadedItem.timeB,
        cityIndexB: cityIdxB >= 0 ? String(cityIdxB) : '0',
        isManualB: cityIdxB < 0,
        latB: String(loadedItem.latB),
        lonB: String(loadedItem.lonB),
        timezoneB: String(loadedItem.timezoneB),

        houseSystem: loadedItem.houseSystem || 'Porphyry'
      });
      calculateSynastry(loadedItem);
    } else {
      handleCalculate();
    }
  }, [loadedItem]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => {
      const updated = {
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      };

      // Auto coords fill for Person A
      if (name === 'cityIndexA' && !updated.isManualA) {
        const city = MAJOR_CITIES[Number(value)];
        if (city) {
          updated.latA = String(city.lat);
          updated.lonA = String(city.lon);
          updated.timezoneA = String(city.timezone);
        }
      }

      // Auto coords fill for Person B
      if (name === 'cityIndexB' && !updated.isManualB) {
        const city = MAJOR_CITIES[Number(value)];
        if (city) {
          updated.latB = String(city.lat);
          updated.lonB = String(city.lon);
          updated.timezoneB = String(city.timezone);
        }
      }
      return updated;
    });
  };

  const calculateSynastry = (data) => {
    const cA = calculateNatalChart(data.date, data.time, data.lat, data.lon, data.timezone, data.houseSystem);
    const cB = calculateNatalChart(data.dateB, data.timeB, data.latB, data.lonB, data.timezoneB, data.houseSystem);
    const sAspects = calculateSynastryAspects(cA.planets, cB.planets);
    const compatibility = calculateCompatibility(sAspects);

    setChartA(cA);
    setChartB(cB);
    setSynastryAspects(sAspects);
    setCompReport(compatibility);
  };

  const handleCalculate = (e) => {
    if (e) e.preventDefault();
    const latA = parseFloat(formData.latA);
    const lonA = parseFloat(formData.lonA);
    const tzA = parseFloat(formData.timezoneA);

    const latB = parseFloat(formData.latB);
    const lonB = parseFloat(formData.lonB);
    const tzB = parseFloat(formData.timezoneB);

    if (isNaN(latA) || isNaN(lonA) || isNaN(tzA) || isNaN(latB) || isNaN(lonB) || isNaN(tzB)) {
      alert('隢炎?亥撓?亦??詨潭?行迤蝣?);
      return;
    }

    const cityA = formData.isManualA ? '?芾???' : MAJOR_CITIES[Number(formData.cityIndexA)].name;
    const cityB = formData.isManualB ? '?芾???' : MAJOR_CITIES[Number(formData.cityIndexB)].name;

    const data = {
      type: 'synastry',
      name: formData.nameA,
      date: formData.dateA,
      time: formData.timeA,
      lat: latA,
      lon: lonA,
      timezone: tzA,
      cityNameA: cityA,

      nameB: formData.nameB,
      dateB: formData.dateB,
      timeB: formData.timeB,
      latB,
      lonB,
      timezoneB: tzB,
      cityNameB: cityB,

      houseSystem: formData.houseSystem,
      timestamp: Date.now()
    };

    calculateSynastry(data);
    setSelectedItem(null);
    onSaveHistory(data);
  };

  const displayItem = hoveredItem || selectedItem;

  const renderDetailsPanel = () => {
    if (!displayItem) {
      return (
        <div className="details-glow-box" style={{ borderLeftColor: 'rgba(255, 255, 255, 0.15)' }}>
          <h4>???犖?鈭?閰唾圾</h4>
          <p>?典椰?湧????歹??批???{formData.nameA}嚗?? {formData.nameB}嚗葉暺??訾?蝺??銝銵冽銝剝?摰?蝵殷?甇方?撠?蝷箏瘛勗?扛撖?靽??摰踹閫????/p>
        </div>
      );
    }

    if (displayItem.type === 'aspect') {
      const asp = displayItem.data;
      const text = getAspectInterpretation(asp.p1, asp.p2, asp.aspectName);
      return (
        <div className="details-glow-box" style={{ borderLeftColor: asp.color }}>
          <h4>
            <span style={{ color: asp.color }}>{asp.aspectSymbol}</span>
            {formData.nameA} ??{asp.p1Name} ??{formData.nameB} ??{asp.p2Name} ??{asp.aspectName} ({asp.exactAngle.toFixed(1)}簞)
          </h4>
          <p>{text}</p>
          <p style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            ????訾??剔內鈭??寥?擳?亙虜鈭?銝剔??飛????隢抒雿?銝??詻?嚗誨銵刻?嗅???憭抵釵嚗??啁雿????詻??嚗????閬??耨銵飛蝧??圾???質玨憿?
          </p>
        </div>
      );
    }

    if (displayItem.type === 'comparison') {
      const pKey = displayItem.key;
      const name = displayItem.name;
      const pA = chartA.planets[pKey];
      const pB = chartB.planets[pKey];

      return (
        <div className="details-glow-box" style={{ borderLeftColor: pA.color }}>
          <h4>? {name} ?賡?瘥?</h4>
          <p style={{ marginBottom: '0.5rem' }}>
            <strong>{formData.nameA} ??{name}嚗?/strong>?賣 {pA.zodiac.name} 蝚?{pA.house} 摰柴?
          </p>
          <p style={{ marginBottom: '0.5rem' }}>
            <strong>{formData.nameB} ??{name}嚗?/strong>?賣 {pB.zodiac.name} 蝚?{pB.house} 摰柴?
          </p>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', borderTop: '1px solid var(--border-glass)', paddingTop: '0.5rem' }}>
            {name === 'Sun' && '憭芷?賡?瘥?嚗????寞敹?敹?鈭箇?餈賣????漲??漣???詨?嚗??怨情?◢鞊∴?嚗誨銵其犖??蝦甇斗???亙?蝝蝒???賢?之瘙箇?銝?閬?隤踴?}
            {name === 'Moon' && '?漁?賡?瘥?嚗蝷粹??寞????冽??扛撖????暺?摨艾?鈭桀?蝝?隢扯蝣箔???函?瘣餅撣訾葉?貉??嚗?銋??閬?皞???蝺?}
            {name === 'Mercury' && '瘞湔??賡?瘥?嚗????寧?皞芋撘??蝣唳??偌?雿末隞?”?賜閰曹?隤迎??血?摰寞??箇???暾刻???瘜?}
            {name === 'Venus' && '???賡?瘥?嚗??暹???憟賬祟蝢??孵潸?????撘瑞?????賢葆靘楛?????答瞍怠撘???}
            {name === 'Mars' && '?急??賡?瘥?嚗蝷粹??寧?瞈?????????函??暹除銵???}
          </p>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="synastry-view">
      <form onSubmit={handleCalculate} className="glass-card" style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          {/* Person A Inputs */}
          <div>
            <h3 style={{ borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.5rem', marginBottom: '1rem', color: 'var(--neon-cyan)' }}>
              蝚砌?鈭粹?蝵?(?批?)
            </h3>
            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label>憪?</label>
              <input
                type="text"
                name="nameA"
                value={formData.nameA}
                onChange={handleChange}
                className="cosmic-input"
                required
              />
            </div>
            <div className="form-grid" style={{ gridTemplateColumns: '1fr 1fr', marginBottom: '1rem' }}>
              <div className="form-group">
                <label>?箇??交?</label>
                <input
                  type="date"
                  name="dateA"
                  value={formData.dateA}
                  onChange={handleChange}
                  className="cosmic-input"
                  required
                />
              </div>
              <div className="form-group">
                <label>?箇???</label>
                <input
                  type="time"
                  name="timeA"
                  value={formData.timeA}
                  onChange={handleChange}
                  className="cosmic-input"
                  required
                />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.3rem' }}>
                <input
                  type="checkbox"
                  name="isManualA"
                  checked={formData.isManualA}
                  onChange={handleChange}
                />
                ??頛詨??
              </label>
              {!formData.isManualA ? (
                <select
                  name="cityIndexA"
                  value={formData.cityIndexA}
                  onChange={handleChange}
                  className="cosmic-select"
                >
                  {MAJOR_CITIES.map((city, idx) => (
                    <option key={idx} value={idx}>
                      {city.name} ({city.country})
                    </option>
                  ))}
                </select>
              ) : (
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <input
                    type="text"
                    name="latA"
                    value={formData.latA}
                    onChange={handleChange}
                    placeholder="蝺臬漲"
                    className="cosmic-input"
                    style={{ flex: 1 }}
                  />
                  <input
                    type="text"
                    name="lonA"
                    value={formData.lonA}
                    onChange={handleChange}
                    placeholder="蝬漲"
                    className="cosmic-input"
                    style={{ flex: 1 }}
                  />
                  <input
                    type="text"
                    name="timezoneA"
                    value={formData.timezoneA}
                    onChange={handleChange}
                    placeholder="?榆"
                    className="cosmic-input"
                    style={{ flex: 1 }}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Person B Inputs */}
          <div>
            <h3 style={{ borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.5rem', marginBottom: '1rem', color: 'var(--neon-gold)' }}>
              蝚砌?鈭粹?蝵?(憭?)
            </h3>
            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label>憪?</label>
              <input
                type="text"
                name="nameB"
                value={formData.nameB}
                onChange={handleChange}
                className="cosmic-input"
                required
              />
            </div>
            <div className="form-grid" style={{ gridTemplateColumns: '1fr 1fr', marginBottom: '1rem' }}>
              <div className="form-group">
                <label>?箇??交?</label>
                <input
                  type="date"
                  name="dateB"
                  value={formData.dateB}
                  onChange={handleChange}
                  className="cosmic-input"
                  required
                />
              </div>
              <div className="form-group">
                <label>?箇???</label>
                <input
                  type="time"
                  name="timeB"
                  value={formData.timeB}
                  onChange={handleChange}
                  className="cosmic-input"
                  required
                />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.3rem' }}>
                <input
                  type="checkbox"
                  name="isManualB"
                  checked={formData.isManualB}
                  onChange={handleChange}
                />
                ??頛詨??
              </label>
              {!formData.isManualB ? (
                <select
                  name="cityIndexB"
                  value={formData.cityIndexB}
                  onChange={handleChange}
                  className="cosmic-select"
                >
                  {MAJOR_CITIES.map((city, idx) => (
                    <option key={idx} value={idx}>
                      {city.name} ({city.country})
                    </option>
                  ))}
                </select>
              ) : (
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <input
                    type="text"
                    name="latB"
                    value={formData.latB}
                    onChange={handleChange}
                    placeholder="蝺臬漲"
                    className="cosmic-input"
                    style={{ flex: 1 }}
                  />
                  <input
                    type="text"
                    name="lonB"
                    value={formData.lonB}
                    onChange={handleChange}
                    placeholder="蝬漲"
                    className="cosmic-input"
                    style={{ flex: 1 }}
                  />
                  <input
                    type="text"
                    name="timezoneB"
                    value={formData.timezoneB}
                    onChange={handleChange}
                    placeholder="?榆"
                    className="cosmic-input"
                    style={{ flex: 1 }}
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-glass)', paddingTop: '1.2rem', marginTop: '1rem' }}>
          <div className="form-group" style={{ width: '200px' }}>
            <label>摰桐??園??/label>
            <select
              name="houseSystem"
              value={formData.houseSystem}
              onChange={handleChange}
              className="cosmic-select"
            >
              <option value="Porphyry">瘜Ｚ? (Porphyry)</option>
              <option value="Equal">蝑悅??(Equal)</option>
            </select>
          </div>
          <button type="submit" className="cosmic-btn">蝜芾ˊ?犖?</button>
        </div>
      </form>

      {chartA && chartB && (
        <div className="chart-layout">
          <div className="chart-wheel-container">
            {/* Draw a double chart wheel: Inner is Chart A, Outer overlay is Chart B planets, center lines are cross-chart aspects */}
            <ChartWheel
              chartData={chartA}
              transitData={{
                planets: chartB.planets,
                transitAspects: synastryAspects
              }}
              onHover={setHoveredItem}
              activeHover={hoveredItem}
            />
          </div>

          <div className="chart-report-container">
            {compReport && (
              <div className="compatibility-header">
                <div className="score-badge">
                  <span className="score-num">{compReport.score}</span>
                  <span className="score-lbl">憟??</span>
                </div>
                <div className="score-info">
                  <h3>??憟?閰?嚗compReport.grade}</h3>
                  <p>
                    ???Ｙ?鈭?{compReport.harmonyCount} ??隢折??嚗??詻????嚗?
                    ??{compReport.challengeCount} ?ㄗ??嚗?????嚗?
                  </p>
                </div>
              </div>
            )}

            <div className="glass-card">
              <h3 style={{ fontFamily: 'var(--font-serif)', marginBottom: '0.8rem' }}>?犖?瘛勗漲閫??</h3>
              {renderDetailsPanel()}
            </div>

            <div className="glass-card">
              <div className="report-tabs">
                <button
                  className={`report-tab-btn ${activeTab === 'aspects' ? 'active' : ''}`}
                  onClick={() => setActiveTab('aspects')}
                >
                  ??訾? ({synastryAspects.length})
                </button>
                <button
                  className={`report-tab-btn ${activeTab === 'placements' ? 'active' : ''}`}
                  onClick={() => setActiveTab('placements')}
                >
                  ????賡?
                </button>
              </div>

              {activeTab === 'aspects' && (
                <div className="aspects-list">
                  {synastryAspects.length === 0 ? (
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textAlign: 'center', padding: '1rem' }}>
                      ?芣炎皜砍?????憿航?銝餉??訾???
                    </p>
                  ) : (
                    synastryAspects.map((asp, idx) => (
                      <div
                        key={`syn-asp-${idx}`}
                        className="aspect-item-card"
                        style={{ cursor: 'pointer' }}
                        onClick={() => setSelectedItem({ type: 'aspect', index: idx, data: asp })}
                      >
                        <div className="aspect-title">
                          <span className="names">
                            <span style={{ color: chartA.planets[asp.p1].color }}>{formData.nameA} ??{asp.p1Symbol} {asp.p1Name}</span>
                            <span style={{ color: asp.color }}>{asp.aspectSymbol} {asp.aspectName}</span>
                            <span style={{ color: chartB.planets[asp.p2].color }}>{formData.nameB} ??{asp.p2Symbol} {asp.p2Name}</span>
                          </span>
                          <span className="aspect-badge" style={{ backgroundColor: `${asp.color}15`, color: asp.color, border: `1px solid ${asp.color}33` }}>
                            {asp.exactAngle.toFixed(1)}簞
                          </span>
                        </div>
                        <p className="aspect-desc">{asp.description}</p>
                      </div>
                    ))
                  )}
                </div>
              )}

              {activeTab === 'placements' && (
                <div className="astro-table-wrapper">
                  <table className="astro-table">
                    <thead>
                      <tr>
                        <th>摰風??/th>
                        <th>{formData.nameA} ??蝵?(?批?)</th>
                        <th>{formData.nameB} ??蝵?(憭?)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.keys(chartA.planets).map(pKey => {
                        const pA = chartA.planets[pKey];
                        const pB = chartB.planets[pKey];
                        return (
                          <tr 
                            key={pKey}
                            style={{ cursor: 'pointer' }}
                            onClick={() => setSelectedItem({ type: 'comparison', key: pKey, name: pA.name })}
                          >
                            <td style={{ color: pA.color, fontWeight: 'bold' }}>
                              {pA.symbol} {pA.name}
                            </td>
                            <td>{pA.zodiac.name} (蝚?{pA.house} 摰?</td>
                            <td>{pB.zodiac.name} (蝚?{pB.house} 摰?</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ?犖???賡??望?勗? (蝞靘???蝮賜? - 蝝?000摮? */}
      {chartA && chartB && compReport && (() => {
        const report = generateSynastryOracle(compReport.score, synastryAspects);
        if (!report) return null;
        return (
          <div className="glass-card" style={{ marginTop: '2.5rem', border: '1px solid rgba(0, 240, 255, 0.2)', background: 'linear-gradient(135deg, rgba(15, 10, 30, 0.7) 0%, rgba(10, 20, 35, 0.7) 100%)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.8rem', marginBottom: '1.5rem' }}>
              <span style={{ fontSize: '1.5rem', color: 'var(--neon-cyan)' }}>??/span>
              <div>
                <h3 style={{ fontFamily: 'var(--font-serif)', color: 'var(--neon-gold)', margin: 0, fontSize: '1.25rem', letterSpacing: '0.05em' }}>
                  {report.title}
                </h3>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>
                  ?寞???犖銵?鈭支??訾?蝎曉?瞍?銋扛撖?靽???
                </p>
              </div>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', lineHeight: '1.8', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              {report.sections.map((sec, idx) => (
                <div key={idx} style={{ background: 'rgba(255, 255, 255, 0.02)', padding: '1.2rem', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.04)' }}>
                  <h4 style={{ color: 'var(--neon-cyan)', marginBottom: '0.6rem', fontSize: '0.95rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontSize: '0.7rem' }}>??/span> {sec.header}
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                    {sec.content.split('\n').filter(p => p.trim()).map((pText, pIdx) => (
                      <p key={pIdx} style={{ textIndent: '2em', margin: 0, textAlign: 'justify' }}>
                        {pText}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })()}
    </div>
  );
}
