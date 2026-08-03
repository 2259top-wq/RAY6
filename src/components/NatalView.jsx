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
import { calculateNatalChart, MAJOR_CITIES } from '../utils/astrology';
import { PLANETS_IN_SIGNS, PLANETS_IN_HOUSES, getAspectInterpretation, generateNatalOracle } from '../utils/interpretations';

export default function NatalView({ onSaveHistory, loadedItem }) {
  const [formData, setFormData] = useState({
    name: '?文???Ｙ揣??,
    date: '2000-01-01',
    time: '12:00',
    cityIndex: '0',
    isManual: false,
    lat: '25.033',
    lon: '121.565',
    timezone: '8',
    houseSystem: 'Porphyry'
  });

  const [chart, setChart] = useState(null);
  const [activeTab, setActiveTab] = useState('planets');
  const [hoveredItem, setHoveredItem] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);

  // Load history item if supplied
  useEffect(() => {
    if (loadedItem) {
      const cityIdx = MAJOR_CITIES.findIndex(c => c.name === loadedItem.cityName);
      setFormData({
        name: loadedItem.name,
        date: loadedItem.date,
        time: loadedItem.time,
        cityIndex: cityIdx >= 0 ? String(cityIdx) : '0',
        isManual: cityIdx < 0,
        lat: String(loadedItem.lat),
        lon: String(loadedItem.lon),
        timezone: String(loadedItem.timezone),
        houseSystem: loadedItem.houseSystem || 'Porphyry'
      });
      const computed = calculateNatalChart(
        loadedItem.date,
        loadedItem.time,
        loadedItem.lat,
        loadedItem.lon,
        loadedItem.timezone,
        loadedItem.houseSystem || 'Porphyry'
      );
      setChart(computed);
    } else {
      // Generate default chart on mount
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
      
      // If not manual, fill city coords
      if (name === 'cityIndex' && !updated.isManual) {
        const city = MAJOR_CITIES[Number(value)];
        if (city) {
          updated.lat = String(city.lat);
          updated.lon = String(city.lon);
          updated.timezone = String(city.timezone);
        }
      }
      return updated;
    });
  };

  const handleCalculate = (e) => {
    if (e) e.preventDefault();
    const latNum = parseFloat(formData.lat);
    const lonNum = parseFloat(formData.lon);
    const tzNum = parseFloat(formData.timezone);

    if (isNaN(latNum) || isNaN(lonNum) || isNaN(tzNum)) {
      alert('隢撓?交????詨?);
      return;
    }

    const computed = calculateNatalChart(
      formData.date,
      formData.time,
      latNum,
      lonNum,
      tzNum,
      formData.houseSystem
    );
    setChart(computed);
    setSelectedItem(null);

    // Save to history
    const cityName = formData.isManual ? '?芾???' : MAJOR_CITIES[Number(formData.cityIndex)].name;
    onSaveHistory({
      type: 'natal',
      name: formData.name,
      date: formData.date,
      time: formData.time,
      lat: latNum,
      lon: lonNum,
      timezone: tzNum,
      cityName,
      houseSystem: formData.houseSystem,
      timestamp: Date.now()
    });
  };

  // Get active item details to display in the report text area
  const displayItem = hoveredItem || selectedItem;

  const renderDetailsPanel = () => {
    if (!displayItem) {
      return (
        <div className="details-glow-box" style={{ borderLeftColor: 'rgba(255, 255, 255, 0.15)' }}>
          <h4>???漣?悅雿底閫?/h4>
          <p>?典椰?湔??支葉?詨?曌??銝銵冽銝剝??遙?????雿?甇方?撠?蝷箏瘛勗??詨??圾霈???賢?蝷箝?/p>
        </div>
      );
    }

    if (displayItem.type === 'planet') {
      const pKey = displayItem.key;
      const pName = displayItem.data.name;
      const zName = displayItem.data.zodiac.name;
      const hNum = displayItem.data.house;

      const signText = PLANETS_IN_SIGNS[pKey]?.[displayItem.data.zodiac.english] || '閫??蝺典神銝?..';
      const houseText = PLANETS_IN_HOUSES[pKey]?.[hNum] || '閫??蝺典神銝?..';

      return (
        <div className="details-glow-box" style={{ borderLeftColor: displayItem.data.color }}>
          <h4>
            <span style={{ color: displayItem.data.color }}>{displayItem.data.symbol}</span>
            {pName} ?賢 {zName} & 蝚?{hNum} 摰?
          </h4>
          <p style={{ marginBottom: '0.75rem' }}><strong>??摨扯嚗?/strong>{signText}</p>
          <p><strong>摰桐??蔭嚗?/strong>{houseText}</p>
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
            {asp.p1Name} ??{asp.p2Name} ??{asp.aspectName} ({asp.exactAngle.toFixed(1)}簞)
          </h4>
          <p>{text}</p>
          <p style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            <strong>?訾??寡釭嚗?/strong>{asp.description} (隤文榆摰寡迂摨佗?{asp.diff.toFixed(1)}簞)
          </p>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="natal-view">
      <form onSubmit={handleCalculate} className="glass-card" style={{ marginBottom: '2rem' }}>
        <div className="form-grid">
          <div className="form-group">
            <label>?Ｙ揣????/label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="cosmic-input"
              required
            />
          </div>
          <div className="form-group">
            <label>?箇??交?</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="cosmic-input"
              required
            />
          </div>
          <div className="form-group">
            <label>?箇???</label>
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              className="cosmic-input"
              required
            />
          </div>
          <div className="form-group">
            <label>敺予摰桐???/label>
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
        </div>

        <div className="form-grid" style={{ gridTemplateColumns: formData.isManual ? '1fr 1fr 1fr 1fr' : '2fr 1fr' }}>
          {!formData.isManual ? (
            <div className="form-group">
              <label>?箇???</label>
              <select
                name="cityIndex"
                value={formData.cityIndex}
                onChange={handleChange}
                className="cosmic-select"
              >
                {MAJOR_CITIES.map((city, idx) => (
                  <option key={idx} value={idx}>
                    {city.name} ({city.country}) - GMT+{city.timezone}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <>
              <div className="form-group">
                <label>蝺臬漲 (?楝?箸迤嚗? 25.03)</label>
                <input
                  type="text"
                  name="lat"
                  value={formData.lat}
                  onChange={handleChange}
                  className="cosmic-input"
                />
              </div>
              <div className="form-group">
                <label>蝬漲 (?梁??箸迤嚗? 121.56)</label>
                <input
                  type="text"
                  name="lon"
                  value={formData.lon}
                  onChange={handleChange}
                  className="cosmic-input"
                />
              </div>
              <div className="form-group">
                <label>???榆 (GMT offset, 憒?8)</label>
                <input
                  type="text"
                  name="timezone"
                  value={formData.timezone}
                  onChange={handleChange}
                  className="cosmic-input"
                />
              </div>
            </>
          )}

          <div className="form-group" style={{ justifyContent: 'center', alignItems: 'flex-start', paddingTop: '1.2rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
              <input
                type="checkbox"
                name="isManual"
                checked={formData.isManual}
                onChange={handleChange}
              />
              ??頛詨蝎曄Ⅱ??
            </label>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="submit" className="cosmic-btn">蝜芾ˊ?砍?</button>
        </div>
      </form>

      {chart && (
        <div className="chart-layout">
          <div className="chart-wheel-container">
            <ChartWheel
              chartData={chart}
              onHover={setHoveredItem}
              activeHover={hoveredItem}
            />
          </div>

          <div className="chart-report-container">
            <div className="glass-card">
              <h3 style={{ fontFamily: 'var(--font-serif)', marginBottom: '0.5rem' }}>??摰??勗?嚗formData.name}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.2rem' }}>
                ?箇???嚗chart.birthDateLocal} (UTC{chart.timezone >= 0 ? `+${chart.timezone}` : chart.timezone}) | 
                摰桐??塚?{chart.houseSystem === 'Equal' ? '蝑悅?? : '瘜Ｚ?'}
              </p>
              
              {renderDetailsPanel()}
            </div>

            <div className="glass-card">
              <div className="report-tabs">
                <button
                  className={`report-tab-btn ${activeTab === 'planets' ? 'active' : ''}`}
                  onClick={() => setActiveTab('planets')}
                >
                  ???賡?
                </button>
                <button
                  className={`report-tab-btn ${activeTab === 'houses' ? 'active' : ''}`}
                  onClick={() => setActiveTab('houses')}
                >
                  敺予摰桐?
                </button>
                <button
                  className={`report-tab-btn ${activeTab === 'aspects' ? 'active' : ''}`}
                  onClick={() => setActiveTab('aspects')}
                >
                  ?訾??拚
                </button>
              </div>

              {activeTab === 'planets' && (
                <div className="astro-table-wrapper">
                  <table className="astro-table">
                    <thead>
                      <tr>
                        <th>??</th>
                        <th>暺??漣</th>
                        <th>?賢摰桐?</th>
                        <th>???/th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.values(chart.planets).map(p => (
                        <tr 
                          key={p.key} 
                          style={{ cursor: 'pointer' }}
                          onClick={() => setSelectedItem({ type: 'planet', key: p.key, data: p })}
                        >
                          <td style={{ color: p.color, fontWeight: 'bold' }}>
                            {p.symbol} {p.name}
                          </td>
                          <td>{p.zodiac.formatted}</td>
                          <td>蝚?{p.house} 摰?/td>
                          <td style={{ color: p.isRetrograde ? '#ff3333' : '#00e5a3' }}>
                            {p.isRetrograde ? '?? ?? : '??'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'houses' && (
                <div className="astro-table-wrapper">
                  <table className="astro-table">
                    <thead>
                      <tr>
                        <th>摰桐?</th>
                        <th>摰桅雿蔭</th>
                        <th>暺?摨行</th>
                      </tr>
                    </thead>
                    <tbody>
                      {chart.houses.map(h => (
                        <tr key={h.number}>
                          <td style={{ fontWeight: 'bold' }}>蝚?{h.number} 摰?/td>
                          <td style={{ color: h.zodiac.color }}>{h.zodiac.name}</td>
                          <td>{h.zodiac.formatted}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'aspects' && (
                <div className="aspects-list">
                  {chart.aspects.length === 0 ? (
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textAlign: 'center', padding: '1rem' }}>
                      ?芣炎皜砍摰寡迂摨衣???蜓閬雿?
                    </p>
                  ) : (
                    chart.aspects.map((asp, idx) => (
                      <div
                        key={`asp-${idx}`}
                        className="aspect-item-card"
                        style={{ cursor: 'pointer' }}
                        onClick={() => setSelectedItem({ type: 'aspect', index: idx, data: asp })}
                      >
                        <div className="aspect-title">
                          <span className="names">
                            <span style={{ color: chart.planets[asp.p1].color }}>{asp.p1Symbol} {asp.p1Name}</span>
                            <span style={{ color: asp.color }}>{asp.aspectSymbol} {asp.aspectName}</span>
                            <span style={{ color: chart.planets[asp.p2].color }}>{asp.p2Symbol} {asp.p2Name}</span>
                          </span>
                          <span className="aspect-badge" style={{ backgroundColor: `${asp.color}15`, color: asp.color, border: `1px solid ${asp.color}33` }}>
                            {asp.exactAngle.toFixed(1)}簞 (頠?撌?{asp.diff.toFixed(1)}簞)
                          </span>
                        </div>
                        <p className="aspect-desc">{asp.description}</p>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ?犖???賡??游??勗? (蝞靘???蝮賜? - 蝝?000摮? */}
      {chart && (() => {
        const report = generateNatalOracle(chart);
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
                  ?寞??冽?賜憭拚????????暺?銝?蝎曉?瞍?銋犖?游??勗?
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
