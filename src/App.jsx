/*
 * Copyright (c) 2026 2259top-wq
 * All Rights Reserved.
 *
 * This software is the confidential and proprietary information of 2259top-wq.
 * You shall not disclose such Confidential Information and shall use it only in
 * accordance with the terms of the license agreement you entered into with 2259top-wq.
 */

import React, { useState, useEffect } from 'react';
import HomeView from './components/HomeView';
import NatalView from './components/NatalView';
import SynastryView from './components/SynastryView';
import TransitView from './components/TransitView';
import TutorialView from './components/TutorialView';

export default function App() {
  const [view, setView] = useState('home');
  const [history, setHistory] = useState([]);
  const [loadedHistoryItem, setLoadedHistoryItem] = useState(null);

  // Load history from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('astrology_history');
      if (stored) {
        setHistory(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load history', e);
    }
  }, []);

  const handleSaveHistory = (item) => {
    setHistory(prev => {
      // Avoid duplicate entries
      const filtered = prev.filter(x => 
        !(x.type === item.type && x.name === item.name && x.date === item.date && x.nameB === item.nameB && x.transitDate === item.transitDate)
      );
      // Keep up to 5 items
      const updated = [item, ...filtered].slice(0, 5);
      localStorage.setItem('astrology_history', JSON.stringify(updated));
      return updated;
    });
  };

  const handleLoadHistory = (item) => {
    setLoadedHistoryItem(item);
    setView(item.type);
  };

  const handleNavigate = (targetView) => {
    setLoadedHistoryItem(null); // Clear loaded item when navigating manually
    setView(targetView);
  };

  return (
    <div className="app-container">
      {/* Premium Glassmorphic Header */}
      <header className="cosmic-header">
        <div className="logo-section" style={{ cursor: 'pointer' }} onClick={() => handleNavigate('home')}>
          <h1>
            ??銋 <span>??Astrolabe</span>
          </h1>
        </div>
        <nav className="cosmic-nav">
          <button 
            className={`nav-btn ${view === 'home' ? 'active' : ''}`}
            onClick={() => handleNavigate('home')}
          >
            擐?
          </button>
          <button 
            className={`nav-btn ${view === 'natal' ? 'active' : ''}`}
            onClick={() => handleNavigate('natal')}
          >
            ?砍?方圾??
          </button>
          <button 
            className={`nav-btn ${view === 'synastry' ? 'active' : ''}`}
            onClick={() => handleNavigate('synastry')}
          >
            ?犖?
          </button>
          <button 
            className={`nav-btn ${view === 'transit' ? 'active' : ''}`}
            onClick={() => handleNavigate('transit')}
          >
            銵??葫
          </button>
          <button 
            className={`nav-btn ${view === 'tutorial' ? 'active' : ''}`}
            onClick={() => handleNavigate('tutorial')}
          >
            ?文摮貉?
          </button>
        </nav>
      </header>

      {/* Main Feature Layout */}
      <main className="main-content">
        {view === 'home' && (
          <HomeView 
            setView={handleNavigate} 
            history={history} 
            onLoadHistory={handleLoadHistory} 
          />
        )}
        {view === 'natal' && (
          <NatalView 
            onSaveHistory={handleSaveHistory} 
            loadedItem={loadedHistoryItem} 
          />
        )}
        {view === 'synastry' && (
          <SynastryView 
            onSaveHistory={handleSaveHistory} 
            loadedItem={loadedHistoryItem} 
          />
        )}
        {view === 'transit' && (
          <TransitView 
            onSaveHistory={handleSaveHistory} 
            loadedItem={loadedHistoryItem} 
          />
        )}
        {view === 'tutorial' && (
          <TutorialView />
        )}
      </main>

      {/* Cosmic Footer */}
      <footer className="cosmic-footer">
        <p style={{ marginBottom: '0.4rem' }}>
          ??銋 ???文??閮?? 穢 2026 (v1.1.0)
        </p>
        <p style={{ fontSize: '0.75rem', opacity: '0.7' }}>
          ??皞镼踹?鈭?蝝?????純瑟???嚗laudius Ptolemaeus嚗????????詻?Tetrabiblos嚗?
          ?祉頂蝯望??100% ?∠?甈霅啁????銝餌??潛?擃移摨衣??Ｗ予?飛蝞?瑽遣??
        </p>
      </footer>
    </div>
  );
}
