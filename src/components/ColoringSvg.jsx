import React, { useState } from 'react';

export function ColoringSvg({ id, width = "100%", height = "100%", className = "" }) {
  const [imgError, setImgError] = useState(false);

  if (!imgError) {
    return (
      <div 
        className={`${className} coloring-image-container`} 
        style={{ width, height, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}
      >
        <img 
          src={`./images/${id}.png`} 
          alt="" 
          onError={() => setImgError(true)}
          style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
        />
      </div>
    );
  }

  // Fallback / SVG Drawings for other cards
  // All SVGs are designed with stroke="black", strokeWidth="2", fill="none" (white background optional)
  return (
    <svg 
      viewBox="0 0 100 100" 
      width={width} 
      height={height} 
      className={`${className} coloring-svg`}
      style={{ display: 'block', margin: 'auto' }}
    >
      <rect x="1" y="1" width="98" height="98" rx="8" fill="white" stroke="#e5e7eb" strokeWidth="1" />
      
      {/* 3. Brachot */}
      {id === "brachot_haetz" && (
        <g stroke="black" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Apple */}
          <path d="M 50 75 C 25 75, 20 35, 45 35 C 50 35, 50 38, 50 38 C 50 38, 50 35, 55 35 C 80 35, 75 75, 50 75 Z" fill="white" />
          {/* Stem */}
          <path d="M 50 35 C 50 25, 58 18, 58 18" />
          {/* Leaf */}
          <path d="M 54 26 C 62 26, 68 20, 68 20 C 68 20, 60 16, 54 22 Z" fill="white" />
          {/* Highlight line */}
          <path d="M 33 45 C 30 52, 32 63, 38 68" strokeWidth="1.5" />
        </g>
      )}

      {id === "brachot_haadama" && (
        <g stroke="black" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Ground dirt lines */}
          <path d="M 15 82 L 85 82" strokeWidth="1.5" />
          <path d="M 25 86 L 75 86" strokeWidth="1" />
          {/* Carrot body */}
          <path d="M 40 45 C 40 45, 42 85, 50 90 C 58 85, 60 45, 60 45 Z" fill="white" />
          {/* Carrot texture lines */}
          <path d="M 43 55 H 48" strokeWidth="1.5" />
          <path d="M 52 63 H 57" strokeWidth="1.5" />
          <path d="M 44 71 H 49" strokeWidth="1.5" />
          <path d="M 50 78 H 54" strokeWidth="1.5" />
          {/* Greens/Leaves */}
          <path d="M 50 45 C 50 35, 42 22, 35 15 C 38 25, 46 38, 50 45 Z" fill="white" />
          <path d="M 50 45 C 50 30, 50 18, 50 10 C 50 18, 50 30, 50 45 Z" fill="white" />
          <path d="M 50 45 C 50 35, 58 22, 65 15 C 62 25, 54 38, 50 45 Z" fill="white" />
        </g>
      )}

      {id === "brachot_mezonot" && (
        <g stroke="black" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Rugelach */}
          <g transform="translate(5, 5) scale(0.9)">
            {/* Base spiral rolls */}
            <path d="M 15 55 C 10 35, 80 20, 85 55 Z" fill="white" />
            <path d="M 28 51 C 28 35, 72 30, 72 51" />
            <path d="M 40 49 C 40 38, 60 38, 60 49" />
            {/* Wrapping creases */}
            <path d="M 25 40 L 32 52" />
            <path d="M 45 32 L 48 49" />
            <path d="M 68 37 L 62 51" />
            <path d="M 80 48 L 74 54" />
            <path d="M 15 52 L 22 55" />
            {/* Chocolate/Powder dots */}
            <circle cx="35" cy="38" r="1.5" fill="black" />
            <circle cx="50" cy="44" r="1.5" fill="black" />
            <circle cx="62" cy="40" r="1.5" fill="black" />
          </g>
        </g>
      )}

      {id === "brachot_shehakol" && (
        <g stroke="black" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Cup */}
          <path d="M 25 25 L 32 75 C 33 80, 67 80, 68 75 L 75 25" fill="white" />
          {/* Water wave inside */}
          <path d="M 28 45 C 35 42, 40 48, 50 45 C 60 42, 65 48, 72 45" />
          {/* Water drops / bubbles */}
          <circle cx="38" cy="55" r="2" />
          <circle cx="62" cy="62" r="3" />
          <circle cx="48" cy="68" r="1.5" />
          {/* Chocolate block next to it */}
          <path d="M 60 65 L 85 55 L 90 70 L 65 80 Z" fill="white" />
          <path d="M 72 60 L 77 75" />
          <path d="M 60 65 L 90 70" strokeWidth="1.5" />
        </g>
      )}

      {/* 4. Shabbat */}
      {id === "shabbat_nerot" && (
        <g stroke="black" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Left Candlestick */}
          <g transform="translate(-10, 0)">
            <path d="M 40 80 L 40 73 C 35 73, 35 68, 40 68 L 41 42 C 38 42, 38 38, 43 38 L 43 32" />
            <path d="M 46 80 L 46 73 C 51 73, 51 68, 46 68 L 45 42 C 48 42, 48 38, 43 38" />
            <path d="M 30 80 H 56" />
            {/* Candle */}
            <rect x="41" y="18" width="4" height="14" fill="white" />
            {/* Flame */}
            <path d="M 43 18 C 41 12, 43 5, 43 5 C 43 5, 45 12, 43 18 Z" fill="white" />
          </g>
          {/* Right Candlestick */}
          <g transform="translate(24, 5)">
            <path d="M 40 80 L 40 73 C 35 73, 35 68, 40 68 L 41 42 C 38 42, 38 38, 43 38 L 43 32" />
            <path d="M 46 80 L 46 73 C 51 73, 51 68, 46 68 L 45 42 C 48 42, 48 38, 43 38" />
            <path d="M 30 80 H 56" />
            {/* Candle */}
            <rect x="41" y="18" width="4" height="14" fill="white" />
            {/* Flame */}
            <path d="M 43 18 C 41 12, 43 5, 43 5 C 43 5, 45 12, 43 18 Z" fill="white" />
          </g>
        </g>
      )}

      {id === "shabbat_kiddush" && (
        <g stroke="black" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Cup Rim & Bowl */}
          <path d="M 30 20 H 70 V 23 C 70 42, 60 52, 50 52 C 40 52, 30 42, 30 23 Z" fill="white" />
          {/* Stem */}
          <path d="M 48 52 V 75" />
          <path d="M 52 52 V 75" />
          <path d="M 45 62 H 55" />
          {/* Base */}
          <path d="M 35 80 C 35 75, 65 75, 65 80 Z" fill="white" />
          {/* Grape design on cup */}
          <circle cx="46" cy="32" r="2.5" />
          <circle cx="50" cy="32" r="2.5" />
          <circle cx="54" cy="32" r="2.5" />
          <circle cx="48" cy="36" r="2.5" />
          <circle cx="52" cy="36" r="2.5" />
          <circle cx="50" cy="40" r="2.5" />
          <path d="M 50 29 V 26" />
        </g>
      )}

      {id === "shabbat_zmirot" && (
        <g stroke="black" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Open Book */}
          <path d="M 12 75 C 25 70, 48 72, 50 78 C 52 72, 75 70, 88 75 L 88 28 C 75 22, 52 25, 50 30 C 48 25, 25 22, 12 28 Z" fill="white" />
          <path d="M 50 30 V 78" />
          {/* Text lines */}
          <path d="M 18 38 H 42" strokeWidth="1.5" />
          <path d="M 18 46 H 42" strokeWidth="1.5" />
          <path d="M 18 54 H 36" strokeWidth="1.5" />
          <path d="M 18 62 H 40" strokeWidth="1.5" />

          <path d="M 58 38 H 82" strokeWidth="1.5" />
          <path d="M 58 46 H 82" strokeWidth="1.5" />
          <path d="M 58 54 H 76" strokeWidth="1.5" />
          <path d="M 58 62 H 80" strokeWidth="1.5" />

          {/* Music Notes floating */}
          <path d="M 32 15 F 1" /> {/* Dummy */}
          <path d="M 28 16 F 5 M 28 16 C 28 13, 34 11, 34 11 V 17 M 28 18 A 2 2 0 1 1 26 16" />
          <path d="M 72 18 F 5 M 72 18 C 72 15, 78 13, 78 13 V 19 M 72 20 A 2 2 0 1 1 70 18" />
        </g>
      )}

      {id === "shabbat_havdalah" && (
        <g stroke="black" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Braided Candle */}
          <g transform="translate(-10, 0)">
            <path d="M 46 80 L 46 25 C 46 25, 54 25, 54 80 Z" fill="white" strokeWidth="1.5" />
            {/* Braids */}
            <path d="M 46 72 C 50 70, 50 68, 54 66" />
            <path d="M 54 72 C 50 70, 50 68, 46 66" />
            <path d="M 46 58 C 50 56, 50 54, 54 52" />
            <path d="M 54 58 C 50 56, 50 54, 46 52" />
            <path d="M 46 44 C 50 42, 50 40, 54 38" />
            <path d="M 54 44 C 50 42, 50 40, 46 38" />
            {/* Multi-wick & Flame */}
            <path d="M 48 25 V 22" />
            <path d="M 52 25 V 22" />
            <path d="M 50 22 C 45 16, 50 8, 50 8 C 50 8, 55 16, 50 22 Z" fill="white" />
          </g>
          {/* Besamim Spice Box */}
          <g transform="translate(25, 10)">
            {/* Stem & Base */}
            <path d="M 35 70 C 35 67, 45 67, 45 70" />
            <path d="M 40 70 V 55" />
            {/* Container box */}
            <rect x="32" y="32" width="16" height="23" rx="2" fill="white" />
            {/* Grid pattern / holes */}
            <circle cx="36" cy="38" r="1" fill="black" />
            <circle cx="44" cy="38" r="1" fill="black" />
            <circle cx="40" cy="43" r="1" fill="black" />
            <circle cx="36" cy="48" r="1" fill="black" />
            <circle cx="44" cy="48" r="1" fill="black" />
            {/* Spire / Top flag */}
            <path d="M 32 32 C 32 32, 40 22, 40 22 C 40 22, 48 32, 48 32 Z" fill="white" />
            <path d="M 40 22 V 12" />
            <path d="M 40 12 L 46 15 L 40 18" fill="white" />
          </g>
        </g>
      )}

      {/* 5. Mikdash */}
      {id === "mikdash_menorah" && (
        <g stroke="black" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Base */}
          <path d="M 40 85 L 42 78 H 58 L 60 85 Z" fill="white" />
          <path d="M 45 78 H 55 V 72 H 45 Z" fill="white" />
          {/* Main central shaft */}
          <path d="M 50 72 V 20" />
          
          {/* 3 pairs of branches - Straight/Diagonal according to Rambam */}
          {/* Inner pair */}
          <path d="M 50 60 L 40 45 V 20" />
          <path d="M 50 60 L 60 45 V 20" />
          {/* Middle pair */}
          <path d="M 50 50 L 32 35 V 20" />
          <path d="M 50 50 L 68 35 V 20" />
          {/* Outer pair */}
          <path d="M 50 40 L 24 25 V 20" />
          <path d="M 50 40 L 76 25 V 20" />

          {/* Knobs / Flowers (circles) along branches */}
          <circle cx="50" cy="65" r="2" fill="white" />
          <circle cx="50" cy="55" r="2" fill="white" />
          <circle cx="50" cy="45" r="2" fill="white" />

          <circle cx="45" cy="52" r="1.5" fill="white" />
          <circle cx="55" cy="52" r="1.5" fill="white" />
          <circle cx="41" cy="40" r="1.5" fill="white" />
          <circle cx="59" cy="40" r="1.5" fill="white" />
          <circle cx="37" cy="30" r="1.5" fill="white" />
          <circle cx="63" cy="30" r="1.5" fill="white" />

          {/* Cups / Lamps on top of branches */}
          {[24, 32, 40, 50, 60, 68, 76].map((x, i) => (
            <g key={i}>
              <path d={`M ${x-3} 20 H ${x+3} V 17 H ${x-3} Z`} fill="white" />
              {/* Flame */}
              <path d={`M ${x} 17 C ${x-1.5} 12, ${x} 8, ${x} 8 C ${x} 8, ${x+1.5} 12, ${x} 17 Z`} fill="white" strokeWidth="1.5" />
            </g>
          ))}
        </g>
      )}

      {id === "mikdash_aron" && (
        <g stroke="black" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Poles (Badim) in background/sides */}
          <path d="M 8 72 L 92 72" strokeWidth="3" />
          <path d="M 8 52 L 92 52" strokeWidth="3" />

          {/* Ark Chest */}
          <rect x="22" y="45" width="56" height="35" rx="2" fill="white" />
          {/* Decorative Crown Border (זר זהב) */}
          <path d="M 20 45 H 80 L 78 41 H 22 Z" fill="white" strokeWidth="2" />
          <path d="M 22 45 L 20 41 M 30 45 L 30 41 M 40 45 L 40 41 M 50 45 L 50 41 M 60 45 L 60 41 M 70 45 L 70 41 M 78 45 L 80 41" strokeWidth="1.5" />

          {/* Rings holding the poles */}
          <circle cx="28" cy="52" r="3.5" fill="white" />
          <circle cx="72" cy="52" r="3.5" fill="white" />
          <circle cx="28" cy="72" r="3.5" fill="white" />
          <circle cx="72" cy="72" r="3.5" fill="white" />

          {/* Lid (כפורת) */}
          <rect x="22" y="38" width="56" height="3" fill="white" />

          {/* Cherubim (כרובים) on Lid facing each other with wings shielding */}
          {/* Left Cherub */}
          <g transform="translate(28, 16)">
            {/* Wing */}
            <path d="M 8 22 C 8 22, 12 5, 22 5 C 16 10, 10 18, 8 22" fill="white" />
            {/* Body */}
            <path d="M 5 22 V 17 C 5 15, 8 15, 8 17 V 22" />
            <circle cx="6" cy="14" r="2.5" fill="white" />
          </g>
          {/* Right Cherub */}
          <g transform="translate(50, 16) scale(-1, 1)">
            {/* Wing */}
            <path d="M -14 22 C -14 22, -10 5, 0 5 C -6 10, -12 18, -14 22" fill="white" />
            {/* Body */}
            <path d="M -17 22 V 17 C -17 15, -14 15, -14 17 V 22" />
            <circle cx="-16" cy="14" r="2.5" fill="white" />
          </g>
        </g>
      )}

      {id === "mikdash_mizbeach" && (
        <g stroke="black" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Altar body */}
          <path d="M 32 85 H 68 V 38 H 32 Z" fill="white" />
          {/* Horns on 4 corners */}
          <path d="M 32 38 L 29 32 H 35 L 35 38 Z" fill="white" />
          <path d="M 68 38 L 71 32 H 65 L 65 38 Z" fill="white" />
          {/* Crown Border (זר זהב) */}
          <path d="M 30 45 H 70 L 68 41 H 32 Z" fill="white" />
          
          {/* Smoke rising */}
          <path d="M 50 32 Q 45 22, 53 15 Q 48 8, 50 5" strokeWidth="2" />
          <path d="M 46 32 Q 52 24, 47 18" strokeWidth="1.5" />
          <path d="M 54 32 Q 48 26, 52 20" strokeWidth="1.5" />
        </g>
      )}

      {id === "mikdash_shulchan" && (
        <g stroke="black" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Table Legs and Base */}
          {/* Front Left Leg */}
          <path d="M 22 69 V 90 H 26 V 69" />
          {/* Front Right Leg */}
          <path d="M 74 69 V 90 H 78 V 69" />
          {/* Back Left Leg */}
          <path d="M 28 69 V 85 H 31 V 69" />
          {/* Back Right Leg */}
          <path d="M 69 69 V 85 H 72 V 69" />
          {/* Horizontal support brace */}
          <path d="M 22 84 H 78" strokeWidth="1.5" />

          {/* Table Top */}
          <rect x="15" y="65" width="70" height="5" fill="white" />
          
          {/* Golden crown border (זר זהב) on table top */}
          <path d="M 15 65 H 85 L 83 62 H 17 Z" fill="white" strokeWidth="2" />
          {/* Crown decorative vertical notches */}
          <path d="M 17 65 L 17 62 M 25 65 L 25 62 M 35 65 L 35 62 M 45 65 L 45 62 M 55 65 L 55 62 M 65 65 L 65 62 M 75 65 L 75 62 M 83 65 L 83 62" strokeWidth="1.5" />

          {/* Left Stack of 6 Loaves (U-shape / תיבה פרוצה) */}
          <g>
            {/* Loaf 0 (rests directly on table top) */}
            <path d="M 24 59 V 65 H 42 V 59" fill="white" strokeWidth="2" />
            {/* Loaf 1 */}
            <path d="M 24 51 V 57 H 42 V 51" fill="white" strokeWidth="2" />
            {/* Loaf 2 */}
            <path d="M 24 43 V 49 H 42 V 43" fill="white" strokeWidth="2" />
            {/* Loaf 3 */}
            <path d="M 24 35 V 41 H 42 V 35" fill="white" strokeWidth="2" />
            {/* Loaf 4 */}
            <path d="M 24 27 V 33 H 42 V 27" fill="white" strokeWidth="2" />
            {/* Loaf 5 */}
            <path d="M 24 19 V 25 H 42 V 19" fill="white" strokeWidth="2" />

            {/* Vertical support poles (סניפין) on sides of left stack */}
            <path d="M 21 65 V 15" />
            <path d="M 45 65 V 15" />
            {/* Pole crowns */}
            <circle cx="21" cy="15" r="1.5" fill="white" />
            <circle cx="45" cy="15" r="1.5" fill="white" />
            
            {/* Horizontal separating rods (קנים) under Loaves 1 to 5 */}
            {[58, 50, 42, 34, 26].map((y, idx) => (
              <g key={idx}>
                {/* Draw rods as double horizontal lines with small thickness */}
                <line x1="20.5" y1={y - 0.5} x2="45.5" y2={y - 0.5} strokeWidth="1" />
                <line x1="20.5" y1={y + 0.5} x2="45.5" y2={y + 0.5} strokeWidth="1" />
                {/* Horizontal slots/forks on poles */}
                <line x1="20" y1={y} x2="22" y2={y} strokeWidth="1.5" />
                <line x1="44" y1={y} x2="46" y2={y} strokeWidth="1.5" />
              </g>
            ))}
          </g>

          {/* Right Stack of 6 Loaves (U-shape / תיבה פרוצה) */}
          <g>
            {/* Loaf 0 (rests directly on table top) */}
            <path d="M 58 59 V 65 H 76 V 59" fill="white" strokeWidth="2" />
            {/* Loaf 1 */}
            <path d="M 58 51 V 57 H 76 V 51" fill="white" strokeWidth="2" />
            {/* Loaf 2 */}
            <path d="M 58 43 V 49 H 76 V 43" fill="white" strokeWidth="2" />
            {/* Loaf 3 */}
            <path d="M 58 35 V 41 H 76 V 35" fill="white" strokeWidth="2" />
            {/* Loaf 4 */}
            <path d="M 58 27 V 33 H 76 V 27" fill="white" strokeWidth="2" />
            {/* Loaf 5 */}
            <path d="M 58 19 V 25 H 76 V 19" fill="white" strokeWidth="2" />

            {/* Vertical support poles (סניפין) on sides of right stack */}
            <path d="M 55 65 V 15" />
            <path d="M 79 65 V 15" />
            {/* Pole crowns */}
            <circle cx="55" cy="15" r="1.5" fill="white" />
            <circle cx="79" cy="15" r="1.5" fill="white" />
            
            {/* Horizontal separating rods (קנים) under Loaves 1 to 5 */}
            {[58, 50, 42, 34, 26].map((y, idx) => (
              <g key={idx}>
                <line x1="54.5" y1={y - 0.5} x2="79.5" y2={y - 0.5} strokeWidth="1" />
                <line x1="54.5" y1={y + 0.5} x2="79.5" y2={y + 0.5} strokeWidth="1" />
                {/* Horizontal slots/forks on poles */}
                <line x1="54" y1={y} x2="56" y2={y} strokeWidth="1.5" />
                <line x1="78" y1={y} x2="80" y2={y} strokeWidth="1.5" />
              </g>
            ))}
          </g>

          {/* Frankincense Cups (שני בזיכי לבונה) in center space on table top */}
          {/* Left Cup */}
          <g transform="translate(47, 57) scale(0.7)">
            <path d="M 2 8 H 8 L 8 10 C 8 11, 7 12, 5 12 C 3 12, 2 11, 2 10 Z" fill="white" strokeWidth="1.5" />
            <path d="M 5 12 V 15" strokeWidth="1.5" />
            <path d="M 3 15 H 7" strokeWidth="1.5" />
            {/* Incense grains representation */}
            <circle cx="3.5" cy="6" r="0.8" fill="black" stroke="none" />
            <circle cx="5" cy="5" r="0.8" fill="black" stroke="none" />
            <circle cx="6.5" cy="6" r="0.8" fill="black" stroke="none" />
          </g>
          {/* Right Cup */}
          <g transform="translate(53, 57) scale(0.7)">
            <path d="M 2 8 H 8 L 8 10 C 8 11, 7 12, 5 12 C 3 12, 2 11, 2 10 Z" fill="white" strokeWidth="1.5" />
            <path d="M 5 12 V 15" strokeWidth="1.5" />
            <path d="M 3 15 H 7" strokeWidth="1.5" />
            {/* Incense grains representation */}
            <circle cx="3.5" cy="6" r="0.8" fill="black" stroke="none" />
            <circle cx="5" cy="5" r="0.8" fill="black" stroke="none" />
            <circle cx="6.5" cy="6" r="0.8" fill="black" stroke="none" />
          </g>
        </g>
      )}

      {/* 6. Ezra */}
      {id === "ezra_shmirat_achim" && (
        <g stroke="black" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Toy Blocks */}
          <g transform="translate(15, 45) scale(0.9)">
            {/* Block A */}
            <rect x="15" y="25" width="22" height="22" rx="2" fill="white" />
            <text x="26" y="41" fontSize="14" fontWeight="bold" textAnchor="middle" stroke="none" fill="black">א</text>
            {/* Block B */}
            <rect x="42" y="25" width="22" height="22" rx="2" fill="white" />
            <text x="53" y="41" fontSize="14" fontWeight="bold" textAnchor="middle" stroke="none" fill="black">ב</text>
            {/* Block C */}
            <rect x="28" y="0" width="22" height="22" rx="2" fill="white" />
            <text x="39" y="16" fontSize="14" fontWeight="bold" textAnchor="middle" stroke="none" fill="black">ג</text>
          </g>
          {/* Baby Rattle */}
          <g transform="translate(55, 30)">
            <circle cx="15" cy="15" r="10" fill="white" />
            <path d="M 15 25 L 15 48" strokeWidth="3" />
            <circle cx="15" cy="48" r="3" fill="black" />
            <line x1="8" y1="15" x2="22" y2="15" strokeWidth="1.5" />
            <line x1="15" y1="8" x2="15" y2="22" strokeWidth="1.5" />
          </g>
          {/* Happy Teddy Bear Head */}
          <g transform="translate(38, 62) scale(0.8)">
            <circle cx="30" cy="30" r="15" fill="white" />
            {/* Ears */}
            <circle cx="15" cy="18" r="5" fill="white" />
            <circle cx="45" cy="18" r="5" fill="white" />
            {/* Eyes */}
            <circle cx="25" cy="28" r="1.5" fill="black" />
            <circle cx="35" cy="28" r="1.5" fill="black" />
            {/* Nose / Mouth */}
            <path d="M 30 33 L 30 36 M 28 38 Q 30 40, 32 38" />
            <ellipse cx="30" cy="33" rx="2" ry="1.5" fill="black" />
          </g>
        </g>
      )}

      {id === "ezra_kelim" && (
        <g stroke="black" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Sink Faucet */}
          <path d="M 20 80 V 55 Q 20 38, 38 38 Q 44 38, 44 44 V 47" />
          <path d="M 44 47 H 42 V 49 H 46 V 47 Z" fill="white" />
          <path d="M 44 49 V 58 L 42 62 M 44 58 L 46 62" strokeWidth="1.5" /> {/* Water drops */}

          {/* Dish rack / bubble cloud */}
          <path d="M 42 75 C 38 68, 55 58, 68 62 C 80 58, 88 68, 82 78 C 85 84, 75 88, 65 85 C 55 88, 45 84, 42 75 Z" fill="white" />
          {/* Plate inside bubbles */}
          <ellipse cx="62" cy="73" rx="14" ry="7" fill="white" />
          <ellipse cx="62" cy="73" rx="9" ry="4" />
          {/* Cup next to it */}
          <path d="M 72 65 L 75 78 C 76 80, 84 80, 85 78 L 88 65" fill="white" />
          <path d="M 85 68 C 88 68, 90 71, 89 74 C 88 77, 84 76, 84 76" />
          {/* Little bubble circles */}
          <circle cx="50" cy="60" r="2.5" />
          <circle cx="56" cy="55" r="1.5" />
          <circle cx="70" cy="52" r="3" />
        </g>
      )}

      {id === "ezra_sidur_heder" && (
        <g stroke="black" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Toy Box */}
          <path d="M 18 55 H 82 V 82 C 82 85, 78 88, 75 88 H 25 C 22 88, 18 85, 18 82 Z" fill="white" />
          <path d="M 18 63 H 82" strokeWidth="1.5" />
          <path d="M 38 75 H 62" strokeWidth="3" /> {/* Handle */}

          {/* Toy Bear inside */}
          <g transform="translate(22, 28) scale(0.7)">
            <circle cx="30" cy="30" r="14" fill="white" />
            <circle cx="16" cy="18" r="5" fill="white" />
            <circle cx="44" cy="18" r="5" fill="white" />
            <circle cx="25" cy="27" r="1.5" fill="black" />
            <circle cx="35" cy="27" r="1.5" fill="black" />
            <path d="M 30 33 C 30 36, 28 38, 28 38 M 30 33 C 30 36, 32 38, 32 38" />
            {/* Bear hands */}
            <circle cx="16" cy="38" r="4" fill="white" />
            <circle cx="44" cy="38" r="4" fill="white" />
          </g>

          {/* Toy Blocks next to bear */}
          <rect x="54" y="38" width="14" height="17" fill="white" />
          <text x="61" y="51" fontSize="10" fontWeight="bold" textAnchor="middle" stroke="none" fill="black">1</text>
          
          {/* Star symbol on toy box */}
          <path d="M 50 67 L 52 71 L 57 71 L 53 74 L 55 78 L 50 75 L 45 78 L 47 74 L 43 71 L 48 71 Z" fill="white" strokeWidth="1.5" />
        </g>
      )}

      {id === "ezra_kibul_kvasim" && (
        <g stroke="black" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Stack of Folded Clothes */}
          <g transform="translate(10, 10)">
            {/* Folded Item 1 (Bottom) */}
            <path d="M 20 75 C 20 70, 60 70, 60 75 C 60 75, 60 67, 20 67 Z" fill="white" />
            <path d="M 20 67 L 20 75 M 60 67 L 60 75" />
            {/* Folded Item 2 */}
            <path d="M 22 67 C 22 62, 58 62, 58 67 C 58 67, 58 59, 22 59 Z" fill="white" />
            <path d="M 22 59 L 22 67 M 58 59 L 58 67" />
            {/* Folded Item 3 */}
            <path d="M 24 59 C 24 54, 56 54, 56 59 C 56 59, 56 51, 24 51 Z" fill="white" />
            <path d="M 24 51 L 24 59 M 56 51 L 56 59" />
            {/* Folded Item 4 (Top - Sweater with Collar) */}
            <path d="M 26 51 C 26 44, 54 44, 54 51 C 54 51, 54 41, 26 41 Z" fill="white" />
            <path d="M 26 41 L 26 51 M 54 41 L 54 51" />
            {/* Collar line V */}
            <path d="M 35 41 L 40 46 L 45 41" />
          </g>

          {/* Clothes Hanger next to stack */}
          <g transform="translate(54, 15) scale(0.9)">
            <path d="M 25 35 L 10 42 C 8 43, 8 46, 12 46 H 38 C 42 46, 42 43, 40 42 Z" fill="white" />
            {/* Hook */}
            <path d="M 25 35 C 25 35, 23 25, 27 25 C 30 25, 29 30, 26 31" />
          </g>
        </g>
      )}

      {/* 7. Chagim */}
      {id === "chagim_shofar" && (
        <g stroke="black" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Shofar body */}
          <path d="M 20 60 C 25 55, 30 45, 30 35 C 35 25, 52 18, 65 18 C 75 18, 85 28, 80 42 C 78 46, 68 50, 58 48 C 48 46, 38 48, 30 58 L 22 66" fill="white" />
          <path d="M 20 60 C 21 62, 23 64, 25 66 Z" fill="white" />
          {/* Mouthpiece */}
          <path d="M 18 58 L 23 63" />
          {/* Ribs / textures */}
          <path d="M 33 34 C 36 29, 44 26, 48 27" />
          <path d="M 39 42 C 43 38, 50 34, 56 35" />
          <path d="M 48 46 C 53 43, 62 40, 68 41" />
          <path d="M 60 48 C 66 46, 73 44, 76 43" strokeWidth="1.5" />
          
          {/* Sound waves blowing out */}
          <path d="M 85 30 C 89 33, 89 39, 85 42" strokeWidth="1.5" />
          <path d="M 90 26 C 96 32, 96 40, 90 46" strokeWidth="2" />
        </g>
      )}

      {id === "chagim_sukkah" && (
        <g stroke="black" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Sukkah structure */}
          {/* Walls */}
          <path d="M 15 85 V 45 H 85 V 85" fill="white" />
          {/* Entrance door */}
          <path d="M 38 85 V 58 H 62 V 85" fill="white" />

          {/* Schach (Bamboo / Leaves on top) */}
          <g transform="translate(0, -2)">
            <rect x="10" y="36" width="80" height="11" rx="2" fill="white" />
            {/* Bamboo slats */}
            <path d="M 12 36 V 47 M 20 36 V 47 M 28 36 V 47 M 36 36 V 47 M 44 36 V 47 M 52 36 V 47 M 60 36 V 47 M 68 36 V 47 M 76 36 V 47 M 84 36 V 47" strokeWidth="1.5" />
            {/* Hanging leaves */}
            <path d="M 16 47 C 16 52, 14 55, 14 55 M 32 47 C 32 53, 30 56, 30 56 M 68 47 C 68 53, 66 56, 66 56 M 82 47 C 82 52, 80 55, 80 55" strokeWidth="2" />
          </g>

          {/* Hanging decorations inside (Paper chains) */}
          <path d="M 17 52 Q 30 58, 42 52" strokeWidth="1.5" />
          <path d="M 58 52 Q 70 58, 83 52" strokeWidth="1.5" />
          {/* Hanging fruit (Apple / Pomegranate) */}
          <circle cx="50" cy="53" r="3" fill="white" />
          <path d="M 50 50 V 46" />
        </g>
      )}

      {id === "chagim_chanukiah" && (
        <g stroke="black" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Base */}
          <path d="M 35 85 H 65 L 61 78 H 39 Z" fill="white" />
          <path d="M 47 78 H 53 V 72 H 47 Z" fill="white" />
          {/* Main shaft */}
          <path d="M 50 72 V 22" />
          
          {/* 8 curved branches */}
          {/* Pair 1 (Inner) */}
          <path d="M 50 60 C 44 60, 42 45, 42 28" />
          <path d="M 50 60 C 56 60, 58 45, 58 28" />
          {/* Pair 2 */}
          <path d="M 50 52 C 36 52, 34 45, 34 28" />
          <path d="M 50 52 C 64 52, 66 45, 66 28" />
          {/* Pair 3 */}
          <path d="M 50 44 C 26 44, 26 45, 26 28" />
          <path d="M 50 44 C 74 44, 74 45, 74 28" />
          {/* Pair 4 (Outer) */}
          <path d="M 50 36 C 18 36, 18 45, 18 28" />
          <path d="M 50 36 C 82 36, 82 45, 82 28" />

          {/* Elevated central Shammash holder */}
          <path d="M 47 22 H 53 V 16 H 47 Z" fill="white" />

          {/* Oil cups/candle holders on 8 branches */}
          {[18, 26, 34, 42, 58, 66, 74, 82].map((x, i) => (
            <path key={i} d={`M ${x-2.5} 28 H ${x+2.5} V 24 H ${x-2.5} Z`} fill="white" strokeWidth="1.5" />
          ))}

          {/* Flames for all 9 */}
          {[18, 26, 34, 42, 50, 58, 66, 74, 82].map((x, i) => {
            const y = x === 50 ? 16 : 24;
            return (
              <path key={i} d={`M ${x} ${y} C ${x-1.5} ${y-5}, ${x} ${y-9}, ${x} ${y-9} C ${x} ${y-9}, ${x+1.5} ${y-5}, ${x} ${y} Z`} fill="white" strokeWidth="1.5" />
            );
          })}
        </g>
      )}

      {id === "chagim_matzah" && (
        <g stroke="black" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Outer wavy boundary */}
          <path d="M 20 20 
                   Q 22 18, 25 20 Q 28 22, 30 20 Q 32 18, 35 20 Q 38 22, 40 20 Q 42 18, 45 20 Q 48 22, 50 20 Q 52 18, 55 20 Q 58 22, 60 20 Q 62 18, 65 20 Q 68 22, 70 20 Q 72 18, 75 20 Q 78 22, 80 20
                   Q 82 22, 80 25 Q 78 28, 80 30 Q 82 32, 80 35 Q 78 38, 80 40 Q 82 42, 80 45 Q 78 48, 80 50 Q 82 52, 80 55 Q 78 58, 80 60 Q 82 62, 80 65 Q 78 68, 80 70 Q 82 72, 80 75 Q 78 78, 80 80
                   Q 78 82, 75 80 Q 72 78, 70 80 Q 68 82, 65 80 Q 62 78, 60 80 Q 58 82, 55 80 Q 52 78, 50 80 Q 48 82, 45 80 Q 42 78, 40 80 Q 38 82, 35 80 Q 32 78, 30 80 Q 28 82, 25 80 Q 22 78, 20 80
                   Q 18 78, 20 75 Q 22 72, 20 70 Q 18 68, 20 65 Q 22 62, 20 60 Q 18 58, 20 55 Q 22 52, 20 50 Q 18 48, 20 45 Q 22 42, 20 40 Q 18 38, 20 35 Q 22 32, 20 30 Q 18 28, 20 25 Q 22 22, 20 20 Z" 
                fill="white" />
          
          {/* Inner offset wavy border to simulate organic hand-baked edges */}
          <path d="M 23 23 
                   Q 25 21, 28 23 Q 31 25, 33 23 Q 35 21, 38 23 Q 41 25, 43 23 Q 45 21, 48 23 Q 51 25, 53 23 Q 55 21, 58 23 Q 61 25, 63 23 Q 65 21, 68 23 Q 71 25, 73 23 Q 75 21, 77 23
                   Q 79 25, 77 28 Q 75 31, 77 33 Q 79 35, 77 38 Q 75 41, 77 43 Q 79 45, 77 48 Q 75 51, 77 53 Q 79 55, 77 58 Q 75 61, 77 63 Q 79 65, 77 68 Q 75 71, 77 73 Q 79 75, 77 77
                   Q 75 79, 73 77 Q 71 75, 68 77 Q 65 79, 63 77 Q 61 75, 58 77 Q 55 79, 53 77 Q 51 75, 48 77 Q 45 79, 43 77 Q 41 75, 38 77 Q 35 79, 33 77 Q 31 75, 28 77 Q 25 79, 23 77
                   Q 21 75, 23 72 Q 25 69, 23 67 Q 21 65, 23 62 Q 25 59, 23 57 Q 21 55, 23 52 Q 25 49, 23 47 Q 21 45, 23 42 Q 25 39, 23 37 Q 21 35, 23 33 Q 25 31, 23 28 Q 25 25, 23 23" 
                strokeWidth="1.5" />

          {/* Crack lines (to make it look crispy and textured) */}
          <path d="M 28 35 L 34 38 L 32 46" strokeWidth="1.5" />
          <path d="M 72 45 L 68 52 L 74 58" strokeWidth="1.5" />
          <path d="M 45 68 L 52 72 L 48 76" strokeWidth="1.5" />

          {/* Toasted spots (oval outlines that kids can color brown) */}
          <ellipse cx="35" cy="58" rx="5" ry="3" strokeWidth="1.5" />
          <ellipse cx="65" cy="32" rx="4" ry="2" strokeWidth="1.5" />
          <ellipse cx="50" cy="74" rx="6" ry="4" strokeWidth="1.5" />
          <ellipse cx="62" cy="65" rx="3" ry="2" strokeWidth="1.5" />

          {/* Perforation holes (wavy rows of dots) */}
          {[28, 35, 42, 49, 56, 63, 70, 77].map((x) => (
            <g key={x} stroke="black" strokeWidth="1.5">
              {[28, 34, 40, 46, 52, 58, 64, 70, 76].map((y) => (
                <circle key={y} cx={x} cy={y} r="0.8" fill="black" stroke="none" />
              ))}
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}
