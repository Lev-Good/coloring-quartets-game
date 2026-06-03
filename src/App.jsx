import React, { useState, useEffect } from 'react';
import { topics as initialTopics } from './cardsData';
import { ColoringSvg } from './components/ColoringSvg';
import './App.css';

function App() {
  const [topics, setTopics] = useState(initialTopics);
  const [printBacks, setPrintBacks] = useState(false);
  const [cardScale, setCardScale] = useState(1.0);
  const [dashedBorders, setDashedBorders] = useState(true);
  const [viewMode, setViewMode] = useState('cards'); // 'cards' | 'box'
  const [editingField, setEditingField] = useState(null); // { type: 'topic'|'card', topicId, cardId, value }
  const [flippedCards, setFlippedCards] = useState({}); // { cardId: boolean }

  // Set card scale CSS variables
  useEffect(() => {
    const widthCm = 6.5 * cardScale;
    const heightCm = 9.5 * cardScale;
    document.documentElement.style.setProperty('--card-width', `${widthCm}cm`);
    document.documentElement.style.setProperty('--card-height', `${heightCm}cm`);
  }, [cardScale]);

  // Set print box mode body class
  useEffect(() => {
    if (viewMode === 'box') {
      document.body.classList.add('print-box-mode');
    } else {
      document.body.classList.remove('print-box-mode');
    }
  }, [viewMode]);

  // Handle printing backs
  const handlePrintBacks = () => {
    document.body.classList.add('print-backs-mode');
    setPrintBacks(true);
    setTimeout(() => {
      window.print();
      setPrintBacks(false);
      document.body.classList.remove('print-backs-mode');
    }, 200);
  };

  // Handle printing fronts
  const handlePrintFronts = () => {
    document.body.classList.remove('print-backs-mode');
    setPrintBacks(false);
    setTimeout(() => {
      window.print();
    }, 100);
  };

  // Handle printing the box
  const handlePrintBox = () => {
    window.print();
  };

  // Toggle card flip animation
  const handleCardClick = (cardId) => {
    setFlippedCards(prev => ({
      ...prev,
      [cardId]: !prev[cardId]
    }));
  };

  // Update text values
  const handleSaveText = () => {
    if (!editingField) return;

    const { type, topicId, cardId, value } = editingField;

    setTopics(prevTopics => 
      prevTopics.map(topic => {
        if (topic.id !== topicId) return topic;

        if (type === 'topic') {
          return { ...topic, name: value };
        } else if (type === 'card') {
          return {
            ...topic,
            cards: topic.cards.map(card => 
              card.id === cardId ? { ...card, name: value } : card
            )
          };
        }
        return topic;
      })
    );

    setEditingField(null);
  };

  // Handle keypress inside input
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSaveText();
    } else if (e.key === 'Escape') {
      setEditingField(null);
    }
  };

  return (
    <div className="app-container">
      {/* Web Header */}
      <header className="app-header">
        <div className="logo-icon">🎨✂️</div>
        <h1>מַשְׂחַק רְבִיעִיּוֹת לִצְבִיעָה וְהַדְפָּסָה</h1>
        <p className="app-subtitle">
          משחק רביעיות חינוכי וערכי המכיל 28 קלפים ב-7 נושאים שונים. 
          הקלפים מתוכננים לצביעה אישית על ידי התלמידות, עם ניקוד מלא המותאם לגילאי 6-8.
        </p>

        {/* Steps for children */}
        <div className="instructions-banner">
          <div className="step-card">
            <div className="step-num">1</div>
            <div className="step-text">
              <h3>עִרְכוּ טֶקְסְט</h3>
              <p>לחצו על כל שם נושא או קלף כדי לשנות את הניקוד או המילים.</p>
            </div>
          </div>
          <div className="step-card">
            <div className="step-num">2</div>
            <div className="step-text">
              <h3>הַדְפִּיסוּ לְדַף A4</h3>
              <p>לחצו על כפתור ההדפסה וקבלו דפים מוכנים לגזירה.</p>
            </div>
          </div>
          <div className="step-card">
            <div className="step-num">3</div>
            <div className="step-text">
              <h3>צִבְעוּ בְּכֵּיף</h3>
              <p>התלמידות יצבעו את איורי הקו המרהיבים בצבעים שהן אוהבות.</p>
            </div>
          </div>
          <div className="step-card">
            <div className="step-num">4</div>
            <div className="step-text">
              <h3>גִּזְרוּ וְשַׂחֲקוּ</h3>
              <p>גזרו לאורך הקווים המקווקווים והתחילו לשחק ברביעיות!</p>
            </div>
          </div>
        </div>
      </header>

      {/* View Switcher Tabs */}
      <div className="view-mode-tabs">
        <button 
          className={`tab-btn ${viewMode === 'cards' ? 'active' : ''}`}
          onClick={() => setViewMode('cards')}
        >
          🎴 קַלְפֵי הַמִּשְׂחָק
        </button>
        <button 
          className={`tab-btn ${viewMode === 'box' ? 'active' : ''}`}
          onClick={() => setViewMode('box')}
        >
          📦 קוּפְסַת אִחְסוּן לְהַדְפָּסָה
        </button>
      </div>

      {/* Customization & Printing Controls Dashboard */}
      <section className="controls-panel">
        {viewMode === 'cards' ? (
          <div className="controls-row">
            <div className="slider-group">
              <span>גּוֹדֶל קְלָפִים:</span>
              <input 
                type="range" 
                min="0.8" 
                max="1.3" 
                step="0.05" 
                value={cardScale} 
                onChange={(e) => setCardScale(parseFloat(e.target.value))} 
              />
              <span style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>{Math.round(cardScale * 100)}%</span>
            </div>

            <label className="checkbox-group">
              <input 
                type="checkbox" 
                checked={dashedBorders} 
                onChange={(e) => setDashedBorders(e.target.checked)} 
              />
              <span>קוֹוִים מְקֻוְקָוִים לִגְזִירָה (מַמְלָץ לַהַדְפָּסָה)</span>
            </label>

            <div className="btn-group">
              <button className="btn" onClick={handlePrintFronts}>
                🖨️ הַדְפֵּס קְלָפִים
              </button>
              <button className="btn btn-secondary" onClick={handlePrintBacks}>
                🌀 הַדְפֵּס גַּב קְלָפִים
              </button>
            </div>
          </div>
        ) : (
          <div className="controls-row" style={{ justifyContent: 'space-between' }}>
            <div style={{ fontSize: '1rem', fontWeight: '500', color: 'var(--text-dark)' }}>
              🖨️ מְפַת הַקּוּפְסָה מְתֹאֶמֶת בְּדִיּוּק לְהַדְפָּסָה עַל דַּף A4 בּוֹדֵד.
            </div>
            <div className="btn-group">
              <button className="btn" onClick={handlePrintBox}>
                🖨️ הַדְפֵּס מַפְת קוּפְסָה
              </button>
            </div>
          </div>
        )}
        
        {viewMode === 'cards' ? (
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textAlign: 'right' }}>
            💡 <strong>טיפ להדפסה דו-צדדית:</strong> הדפיסו קודם את הקלפים, הפכו את הדף במדפסת, ואז לחצו על "הדפס גב קלפים" כדי לקבל משחק מותאם משני הצדדים!
          </div>
        ) : (
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textAlign: 'right' }}>
            💡 <strong>טיפ לקבלת קופסה עמידה:</strong> מומלץ להדפיס את מפת הקופסה על נייר עבה (בריסטול / נייר פוטו 220-300 גרם) כדי שהקופסה תישמר לאורך זמן!
          </div>
        )}
      </section>

      {/* VIEW CARDS MODE */}
      {viewMode === 'cards' && (
        <main className="topics-container">
          {topics.map((topic) => (
            <section 
              key={topic.id} 
              className="topic-section" 
              style={{ 
                '--topic-color': topic.color,
                '--bg-light': topic.bgLight 
              }}
            >
              <div className="topic-header">
                <h2 className="topic-title">
                  📚 
                  {editingField && editingField.type === 'topic' && editingField.topicId === topic.id ? (
                    <input 
                      type="text" 
                      className="editable-input" 
                      value={editingField.value} 
                      onChange={(e) => setEditingField({ ...editingField, value: e.target.value })}
                      onBlur={handleSaveText}
                      onKeyDown={handleKeyDown}
                      autoFocus
                    />
                  ) : (
                    <span 
                      className="editable-text" 
                      title="לחצו לעריכת שם הנושא"
                      onClick={() => setEditingField({ type: 'topic', topicId: topic.id, value: topic.name })}
                    >
                      {topic.name}
                    </span>
                  )}
                </h2>
                <span className="topic-badge">סִדְרָה שֶׁל 4 קְלָפִים</span>
              </div>

              <div className="cards-grid">
                {topic.cards.map((card) => {
                  const otherCards = topic.cards.filter(c => c.id !== card.id);
                  const isFlipped = flippedCards[card.id];

                  return (
                    <div 
                      key={card.id} 
                      className={`card-flip-container ${isFlipped ? 'flipped' : ''}`}
                      onClick={() => handleCardClick(card.id)}
                      title="לחצו כדי להפוך ולראות את גב הקלף"
                    >
                      <div className="card-flip-inner">
                        
                        {/* CARD FRONT COVER */}
                        <div className={`card-front ${dashedBorders ? 'dashed-border' : ''}`} style={{ '--topic-color': topic.color, '--bg-light': topic.bgLight }}>
                          <div className="card-header">
                            <div className="card-topic-name">{topic.name}</div>
                            <h3 className="card-title">
                              {editingField && editingField.type === 'card' && editingField.cardId === card.id ? (
                                <input 
                                  type="text" 
                                  className="editable-input" 
                                  value={editingField.value} 
                                  onChange={(e) => setEditingField({ ...editingField, value: e.target.value })}
                                  onBlur={handleSaveText}
                                  onKeyDown={handleKeyDown}
                                  onClick={(e) => e.stopPropagation()} // Stop flip trigger when editing
                                  autoFocus
                                />
                              ) : (
                                <span 
                                  className="editable-text" 
                                  title="לחצו לעריכת שם הקלף"
                                  onClick={(e) => {
                                    e.stopPropagation(); // Stop flip trigger
                                    setEditingField({ type: 'card', topicId: topic.id, cardId: card.id, value: card.name });
                                  }}
                                >
                                  {card.name}
                                </span>
                              )}
                            </h3>
                          </div>

                          {/* Large Illustration Area */}
                          <div className="card-main-image-area">
                            <ColoringSvg id={card.id} />
                          </div>

                          {/* Bottom List of 3 other cards */}
                          <div className="card-bottom-list">
                            {otherCards.map((oc) => (
                              <div key={oc.id} className="other-card-item">
                                <div className="other-card-thumb">
                                  <ColoringSvg id={oc.id} />
                                </div>
                                <span className="other-card-name">{oc.name}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* CARD BACK COVER */}
                        <div className="card-back">
                          <div className="card-back-pattern" style={{ '--primary-pink': topic.color }}></div>
                          <div className="card-back-logo">⭐</div>
                          <div className="card-back-text">{topic.name}</div>
                          <div className="card-back-sub">רְבִיעִיּוֹת</div>
                        </div>

                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}

          {/* SPECIAL SECTION: GAME RULES CARD */}
          <section 
            className="topic-section rules-section" 
            style={{ 
              '--topic-color': '#f59e0b',
              '--bg-light': '#fffbeb' 
            }}
          >
            <div className="topic-header">
              <h2 className="topic-title">
                📜 הוֹרָאוֹת הַמִּשְׂחָק (מַדְרִיךְ לַיְּלָדוֹת)
              </h2>
              <span className="topic-badge">כַּרְטִיס בּוֹדֵד לִגְזִירָה</span>
            </div>

            <div className="cards-grid" style={{ justifyContent: 'center' }}>
              <div 
                className={`card-flip-container ${flippedCards['rules_card'] ? 'flipped' : ''}`}
                onClick={() => handleCardClick('rules_card')}
                title="לחצו כדי להפוך ולראות את גב קלף ההוראות"
              >
                <div className="card-flip-inner">
                  
                  {/* CARD FRONT */}
                  <div className={`card-front ${dashedBorders ? 'dashed-border' : ''}`} style={{ '--topic-color': '#f59e0b', '--bg-light': '#fffbeb', padding: '8px' }}>
                    <div className="card-header" style={{ marginBottom: '4px' }}>
                      <div className="card-topic-name">הוֹרָאוֹת הַמִּשְׂחָק</div>
                      <h3 className="card-title" style={{ fontSize: '0.95rem' }}>אֵיךְ מְשַׂחֲקִים?</h3>
                    </div>

                    {/* Rules Text Content Area */}
                    <div className="rules-card-body" style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'right', fontSize: '0.74rem', lineHeight: '1.25', direction: 'rtl', padding: '4px', border: '1px dashed #d1d5db', borderRadius: '8px', background: '#fff' }}>
                      <div style={{ fontWeight: 'bold', color: '#d97706', marginBottom: '4px', textAlign: 'center', fontSize: '0.78rem' }}>
                        מַטְרַת הַמִּשְׂחָק: לֶאֱסֹף סְדָרוֹת שֶׁל 4 קְלָפִים בְּאוֹתוֹ נוֹשֵׂא.
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                        <div><strong>1.</strong> מְחַלְּקִים 4 קְלָפִים לְכָל אַחַת.</div>
                        <div><strong>2.</strong> הַשְּׁאָר בַּקֻּפָּה בָּאֶמְצַע.</div>
                        <div><strong>3.</strong> בַּתּוֹר שֶׁלָּךְ, בַּקְּשִׁי מֵחֲבֵרָה קְלָף מִסִּדְרָה שֶׁיֵּשׁ לָךְ.</div>
                        <div><strong>4.</strong> אִם יֵשׁ לָהּ – הִיא נוֹתֶנֶת לָךְ.</div>
                        <div><strong>5.</strong> אִם אֵין לָהּ – קְחִי קְלָף מֵהַקֻּפָּה וְהַתּוֹר עוֹבֵר הָלְאָה.</div>
                        <div><strong>6.</strong> מִי שֶׁהִשְׁלִימָה 4 קְלָפִים – מַנִּיחָה אוֹתָם בַּצַּד.</div>
                      </div>
                      <div style={{ fontWeight: 'bold', color: '#d97706', marginTop: '4px', textAlign: 'center', fontSize: '0.78rem' }}>
                        הַמְנַצַּחַת: מִי שֶׁאָסְפָה הֲכִי הַרְבֵּה רְבִיעִיּוֹת!
                      </div>
                    </div>

                    {/* Cute coloring border/icons at bottom of rules card */}
                    <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', marginTop: '4px', fontSize: '0.8rem', opacity: 0.7, color: '#d97706' }}>
                      <span>⭐</span>
                      <span>🎨</span>
                      <span>📜</span>
                      <span>🎨</span>
                      <span>⭐</span>
                    </div>
                  </div>

                  {/* CARD BACK */}
                  <div className="card-back">
                    <div className="card-back-pattern" style={{ '--primary-pink': '#f59e0b' }}></div>
                    <div className="card-back-logo">📜</div>
                    <div className="card-back-text">הוֹרָאוֹת הַמִּשְׂחָק</div>
                    <div className="card-back-sub">רְבִיעִיּוֹת</div>
                  </div>

                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* VIEW STORAGE BOX MODE */}
      {viewMode === 'box' && (
        <main className="printable-box-view" style={{ display: 'block', padding: '20px 0' }}>
          <div className="box-instructions" style={{ maxWidth: '600px', margin: '0 auto 24px auto', padding: '16px', background: '#fff', borderRadius: '16px', border: '1px solid #e5e7eb', fontSize: '0.95rem', lineHeight: '1.6', textAlign: 'right' }}>
            <h3 style={{ color: 'var(--primary-pink)', marginBottom: '8px', fontFamily: 'var(--font-kids)' }}>✂️ הוֹרָאוֹת הַרְכָּבָה לַקּוּפְסָה:</h3>
            <ol style={{ paddingRight: '20px', margin: 0 }}>
              <li>הדפיסו את מפת הקופסה על דף A4 בודד (עדיף נייר בריסטול עבה).</li>
              <li><strong>גזרו</strong> בדיוק רב לאורך כל הקווים השחורים הרציפים (✂️).</li>
              <li><strong>קפלו</strong> פנימה לאורך כל הקווים האדומים המקווקווים (`- - -`).</li>
              <li>מרחו מעט דבק פלסטי או דבק סטיק על <strong>לשוניות ההדבקה האפורות</strong> (🧴).</li>
              <li>הדביקו את הלשוניות האפורות לצדדים הפנימיים של הדופן הקדמית ליצירת קופסה יציבה.</li>
              <li>הכניסו את 28 קלפי הרביעיות הצבועים פנימה, וסגרו עם הלשונית העליונה!</li>
            </ol>
          </div>

          <div className="box-svg-wrapper">
            <svg 
              viewBox="0 0 210 297" 
              className="box-net-svg"
              style={{ 
                width: '100%', 
                maxWidth: '480px', 
                height: 'auto',
                display: 'block', 
                margin: '0 auto', 
                background: 'white', 
                borderRadius: '16px', 
                boxShadow: 'var(--card-shadow)', 
                border: '1px solid #e5e7eb',
                padding: '10mm'
              }}
            >
              {/* Outer boundary guidelines for reference */}
              <rect x="5" y="5" width="200" height="287" rx="3" fill="none" stroke="#f3f4f6" strokeWidth="0.5" strokeDasharray="5,5" />
              
              {/* Scissors hint graphic outside the net */}
              <text x="25" y="25" fontSize="6" fill="#9ca3af">✂️ גזרו לאורך הקווים השחורים</text>
              <text x="25" y="33" fontSize="6" fill="#ef4444">- - קפלו לאורך הקווים האדומים</text>
              
              {/* The Tuck Box Net */}
              <g stroke="black" strokeLinecap="round" strokeLinejoin="round" fill="none">
                
                {/* 1. GLUE FLAPS (Gray filled areas with Glue text) */}
                {/* Left Glue Flap */}
                <path d="M 59 32 L 49 37 L 49 125 L 59 130 Z" fill="#f3f4f6" strokeWidth="1" />
                
                {/* Right Glue Flap */}
                <path d="M 151 32 L 161 37 L 161 125 L 151 130 Z" fill="#f3f4f6" strokeWidth="1" />

                {/* Glue Text labels */}
                <text x="54" y="81" textAnchor="middle" fontSize="3" transform="rotate(-90, 54, 81)" fill="#9ca3af" stroke="none">🧴 מִרְחוּ דֶּבֶק כָּאן</text>
                <text x="156" y="81" textAnchor="middle" fontSize="3" transform="rotate(90, 156, 81)" fill="#9ca3af" stroke="none">🧴 מִרְחוּ דֶּבֶק כָּאן</text>

                {/* 2. DUST FLAPS (Top corners) */}
                {/* Top Left Dust Flap */}
                <path d="M 59 32 L 59 20 C 63 20, 68 20, 71 20" strokeWidth="1" />
                {/* Top Right Dust Flap */}
                <path d="M 151 32 L 151 20 C 147 20, 142 20, 139 20" strokeWidth="1" />

                {/* 3. TUCK TAB & TOP FLAP */}
                {/* Top Flap Outer Left and Right edges */}
                <line x1="71" y1="20" x2="71" y2="32" strokeWidth="1" />
                <line x1="139" y1="20" x2="139" y2="32" strokeWidth="1" />
                {/* Tuck tab (inserted into box) */}
                <path d="M 71 20 L 76 4 C 77 2, 80 2, 81 2 L 129 2 C 130 2, 133 2, 134 4 L 139 20" strokeWidth="1" />

                {/* 4. SOLID CUT BORDERS (Edges of Front, Back, Sides and Bottom) */}
                {/* Outer borders of side panels */}
                <line x1="59" y1="32" x2="59" y2="130" strokeWidth="1" />
                <line x1="151" y1="32" x2="151" y2="130" strokeWidth="1" />
                {/* Top cuts of side panels */}
                <line x1="59" y1="32" x2="71" y2="32" strokeWidth="1" />
                <line x1="139" y1="32" x2="151" y2="32" strokeWidth="1" />
                {/* Bottom cuts of side panels */}
                <line x1="59" y1="130" x2="71" y2="130" strokeWidth="1" />
                <line x1="139" y1="130" x2="151" y2="130" strokeWidth="1" />
                {/* Front panel bottom edge */}
                <line x1="71" y1="240" x2="139" y2="240" strokeWidth="1" />
                {/* Front panel vertical sides */}
                <line x1="71" y1="142" x2="71" y2="240" strokeWidth="1" />
                <line x1="139" y1="142" x2="139" y2="240" strokeWidth="1" />

                {/* 5. RED DASHED FOLD LINES (Indicating where to score and fold) */}
                <g stroke="red" strokeWidth="0.5" strokeDasharray="1.5,1.5">
                  {/* Vertical folds around Back panel */}
                  <line x1="71" y1="32" x2="71" y2="130" />
                  <line x1="139" y1="32" x2="139" y2="130" />
                  {/* Vertical folds for glue flaps */}
                  <line x1="59" y1="32" x2="59" y2="130" />
                  <line x1="151" y1="32" x2="151" y2="130" />
                  {/* Horizontal folds around Back panel (Top and bottom of back) */}
                  <line x1="71" y1="32" x2="139" y2="32" />
                  <line x1="71" y1="130" x2="139" y2="130" />
                  {/* Horizontal folds for Top tuck tab */}
                  <line x1="71" y1="20" x2="139" y2="20" />
                  {/* Horizontal folds for Front panel connecting to bottom */}
                  <line x1="71" y1="142" x2="139" y2="142" />
                  {/* Top dust flap folds */}
                  <line x1="59" y1="32" x2="71" y2="32" />
                  <line x1="139" y1="32" x2="151" y2="32" />
                </g>

                {/* 6. BOX PANEL TEXT & GRAPHICS (Coloring style) */}
                {/* SIDE PANELS TEXT (Vertical) */}
                <text x="65" y="81" textAnchor="middle" fontSize="5.5" fontFamily="var(--font-kids)" fontWeight="bold" fill="#374151" stroke="none" transform="rotate(-90, 65, 81)">רְבִיעִיּוֹת</text>
                <text x="145" y="81" textAnchor="middle" fontSize="5.5" fontFamily="var(--font-kids)" fontWeight="bold" fill="#374151" stroke="none" transform="rotate(90, 145, 81)">רְבִיעִיּוֹת</text>

                {/* BACK PANEL CONTENT (Name field and coloring flower) */}
                <g stroke="none" fill="#374151">
                  <text x="105" y="52" textAnchor="middle" fontSize="5.5" fontFamily="var(--font-kids)" fontWeight="bold" fill="#ff5c7d">קֻפְסַת הָרְבִיעִיּוֹת שֶׁלִּי</text>
                  <text x="105" y="70" textAnchor="middle" fontSize="4.2">הַשֵּׁם שֶׁלִּי: __________________</text>
                </g>
                {/* Coloring Flower outline on back panel */}
                <g stroke="#374151" strokeWidth="0.4" fill="none" transform="translate(105, 96)">
                  <circle cx="0" cy="0" r="3" fill="white" />
                  <circle cx="0" cy="-5" r="3.5" />
                  <circle cx="0" cy="5" r="3.5" />
                  <circle cx="-5" cy="0" r="3.5" />
                  <circle cx="5" cy="0" r="3.5" />
                  <circle cx="-3.5" cy="-3.5" r="3.5" />
                  <circle cx="3.5" cy="-3.5" r="3.5" />
                  <circle cx="-3.5" cy="3.5" r="3.5" />
                  <circle cx="3.5" cy="3.5" r="3.5" />
                </g>

                {/* FRONT PANEL CONTENT (Cute cover page for coloring) */}
                {/* Frame border */}
                <rect x="76" y="152" width="58" height="78" rx="6" stroke="#9ca3af" strokeWidth="0.4" strokeDasharray="1,1" fill="none" />
                {/* Cover Texts */}
                <g stroke="none" fill="#374151" textAnchor="middle">
                  <text x="105" y="172" fontSize="8" fontFamily="var(--font-kids)" fontWeight="bold" fill="#ff5c7d">רְבִיעִיּוֹת</text>
                  <text x="105" y="185" fontSize="4.2" fontWeight="500">מִשְׂחַק קְלָפִים לִצְבִיעָה</text>
                </g>
                {/* Crayons illustrations to color */}
                <g stroke="#374151" strokeWidth="0.4" fill="none" transform="translate(105, 205)">
                  {/* Crayon 1 (left) */}
                  <g transform="translate(-10, 0) rotate(-15)">
                    <rect x="-2" y="0" width="4" height="15" rx="0.5" fill="white" />
                    <path d="M -2 0 L 0 -4 L 2 0 Z" fill="white" />
                    <line x1="-2" y1="4" x2="2" y2="4" strokeWidth="0.3" />
                    <line x1="-2" y1="11" x2="2" y2="11" strokeWidth="0.3" />
                  </g>
                  {/* Crayon 2 (middle - vertical) */}
                  <g transform="translate(0, -2)">
                    <rect x="-2" y="0" width="4" height="17" rx="0.5" fill="white" />
                    <path d="M -2 0 L 0 -4 L 2 0 Z" fill="white" />
                    <line x1="-2" y1="4" x2="2" y2="4" strokeWidth="0.3" />
                    <line x1="-2" y1="13" x2="2" y2="13" strokeWidth="0.3" />
                  </g>
                  {/* Crayon 3 (right) */}
                  <g transform="translate(10, 0) rotate(15)">
                    <rect x="-2" y="0" width="4" height="15" rx="0.5" fill="white" />
                    <path d="M -2 0 L 0 -4 L 2 0 Z" fill="white" />
                    <line x1="-2" y1="4" x2="2" y2="4" strokeWidth="0.3" />
                    <line x1="-2" y1="11" x2="2" y2="11" strokeWidth="0.3" />
                  </g>
                </g>

                {/* Stars decorations on cover */}
                <g stroke="#374151" strokeWidth="0.4" fill="none">
                  {/* Top Left Star */}
                  <path d="M 82 160 L 83 162 L 85 162 L 83.5 163 L 84 165 L 82 164 L 80 165 L 80.5 163 L 79 162 L 81 162 Z" />
                  {/* Bottom Right Star */}
                  <path d="M 128 222 L 129 224 L 131 224 L 129.5 225 L 130 227 L 128 226 L 126 227 L 126.5 225 L 125 224 L 127 224 Z" />
                </g>
                
              </g>
            </svg>
          </div>
        </main>
      )}

      {/* Web Footer */}
      <footer className="app-footer">
        <p>מַשְׂחַק רְבִיעִיּוֹת לִצְבִיעָה | נוֹצַר בְּאַהֲבָה <span className="heart-icon">❤️</span> לְתַלְמִידוֹת כִּתָּה א׳-ב׳</p>
        <p>© כל הזכויות שמורות - ניתן להדפסה חופשית לצרכים חינוכיים בלבד</p>
      </footer>
    </div>
  );
}

export default App;
