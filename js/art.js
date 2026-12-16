/**
 * 卡片插圖：全部用 SVG 程式繪製（原創、無外部圖片、可無限縮放）
 * cardFaceSVG(card) → 正面插圖
 * cardBackSVG()     → 牌背
 */
(function () {
  let uid = 0;
  const nextId = (p) => `${p}-${++uid}`;

  // 依卡片 id 產生固定的偽隨機數，讓每張卡的星點位置固定
  function seeded(seed) {
    let s = seed * 9301 + 49297;
    return () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
  }

  function starPoints(cx, cy, outer, inner, n = 5) {
    const pts = [];
    for (let i = 0; i < n * 2; i++) {
      const r = i % 2 === 0 ? outer : inner;
      const a = (Math.PI / n) * i - Math.PI / 2;
      pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
    }
    return pts.join(' ');
  }

  /* ---------- 神秘符號 ---------- */
  const SYMBOLS = {
    moon: (c) => `
      <path d="M108 36 A25 25 0 1 0 108 86 A31 31 0 0 1 108 36 Z" fill="${c}"/>
      <circle cx="128" cy="46" r="2.2" fill="${c}" opacity=".8"/>
      <circle cx="134" cy="66" r="1.5" fill="${c}" opacity=".6"/>`,
    star: (c) => `
      <polygon points="${starPoints(100, 60, 26, 11)}" fill="${c}"/>
      <polygon points="${starPoints(136, 40, 7, 3)}" fill="${c}" opacity=".7"/>
      <polygon points="${starPoints(66, 78, 5, 2)}" fill="${c}" opacity=".6"/>`,
    crystal: (c) => `
      <circle cx="100" cy="56" r="24" fill="${c}" opacity=".35" stroke="${c}" stroke-width="2"/>
      <circle cx="92" cy="48" r="6" fill="#fff" opacity=".7"/>
      <path d="M80 84 L120 84 L114 94 L86 94 Z" fill="${c}"/>`,
    book: (c) => `
      <path d="M100 52 Q84 44 68 48 L68 84 Q84 80 100 88 Z" fill="${c}" opacity=".9"/>
      <path d="M100 52 Q116 44 132 48 L132 84 Q116 80 100 88 Z" fill="${c}" opacity=".7"/>
      <polygon points="${starPoints(100, 34, 8, 3, 4)}" fill="#fff" opacity=".9"/>`,
    sun: (c) => {
      let rays = '';
      for (let i = 0; i < 12; i++) {
        const a = (Math.PI * 2 * i) / 12;
        const x1 = 100 + 22 * Math.cos(a), y1 = 60 + 22 * Math.sin(a);
        const x2 = 100 + 32 * Math.cos(a), y2 = 60 + 32 * Math.sin(a);
        rays += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`;
      }
      return `${rays}<circle cx="100" cy="60" r="17" fill="${c}"/>`;
    },
    wheel: (c) => `
      <circle cx="100" cy="60" r="22" fill="${c}"/>
      <path d="M82 50 Q100 62 118 46 M80 62 Q100 74 120 58 M86 74 Q100 80 114 72" stroke="#fff" stroke-width="2" fill="none" opacity=".55"/>
      <path d="M120 70 Q138 80 130 92 Q124 100 138 104" stroke="${c}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
    cloud: (c) => `
      <g fill="${c}">
        <circle cx="84" cy="64" r="14"/><circle cx="102" cy="54" r="18"/>
        <circle cx="120" cy="64" r="13"/><rect x="72" y="62" width="60" height="16" rx="8"/>
      </g>
      <polygon points="${starPoints(140, 42, 5, 2)}" fill="#fff" opacity=".8"/>`,
    key: (c) => `
      <circle cx="80" cy="60" r="13" fill="none" stroke="${c}" stroke-width="5"/>
      <rect x="92" y="57" width="42" height="6" rx="3" fill="${c}"/>
      <rect x="120" y="62" width="5" height="10" rx="1.5" fill="${c}"/>
      <rect x="128" y="62" width="5" height="7" rx="1.5" fill="${c}"/>`,
    candle: (c) => `
      <path d="M100 30 Q110 46 100 56 Q90 46 100 30 Z" fill="${c}"/>
      <path d="M100 40 Q104 48 100 53 Q96 48 100 40 Z" fill="#fff" opacity=".8"/>
      <rect x="90" y="58" width="20" height="32" rx="3" fill="#fff6e8"/>
      <circle cx="100" cy="44" r="18" fill="${c}" opacity=".15"/>`,
    constellation: (c) => `
      <polyline points="70,74 88,50 112,62 132,40" fill="none" stroke="${c}" stroke-width="1.5" opacity=".7"/>
      <polygon points="${starPoints(70, 74, 6, 2.5)}" fill="${c}"/>
      <polygon points="${starPoints(88, 50, 8, 3)}" fill="${c}"/>
      <polygon points="${starPoints(112, 62, 6, 2.5)}" fill="${c}"/>
      <polygon points="${starPoints(132, 40, 7, 3)}" fill="${c}"/>`,
    fish: (c) => `
      <ellipse cx="96" cy="60" rx="24" ry="13" fill="${c}"/>
      <polygon points="118,60 136,46 136,74" fill="${c}"/>
      <circle cx="84" cy="57" r="3" fill="#1c1c2e"/>
      <path d="M100 50 Q104 60 100 70" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>`,
    hourglass: (c) => `
      <rect x="78" y="30" width="44" height="5" rx="2" fill="${c}"/>
      <rect x="78" y="87" width="44" height="5" rx="2" fill="${c}"/>
      <path d="M84 35 L116 35 L102 61 L116 87 L84 87 L98 61 Z" fill="none" stroke="${c}" stroke-width="2.5"/>
      <path d="M90 41 L110 41 L100 57 Z M100 66 L112 84 L88 84 Z" fill="${c}" opacity=".7"/>`
  };

  /* ---------- 貓咪本體 ---------- */
  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    const clamp = (v) => Math.max(0, Math.min(255, v));
    const r = clamp((n >> 16) + amt), g = clamp(((n >> 8) & 255) + amt), b = clamp((n & 255) + amt);
    return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
  }

  function isDark(hex) {
    const n = parseInt(hex.slice(1), 16);
    return ((n >> 16) * 0.299 + ((n >> 8) & 255) * 0.587 + (n & 255) * 0.114) < 110;
  }

  function cat(card) {
    const fur = card.fur;
    const line = shade(fur, -70);
    const belly = isDark(fur) ? shade(fur, 30) : shade(fur, 25);
    const eye = isDark(fur) ? card.accent : '#2b2238';
    const sleepy = ['sun', 'cloud', 'candle'].includes(card.symbol);

    const eyes = sleepy
      ? `<path d="M74 152 Q82 160 90 152" stroke="${eye}" stroke-width="3" fill="none" stroke-linecap="round"/>
         <path d="M110 152 Q118 160 126 152" stroke="${eye}" stroke-width="3" fill="none" stroke-linecap="round"/>`
      : `<ellipse cx="82" cy="152" rx="7.5" ry="9.5" fill="${eye}"/>
         <ellipse cx="118" cy="152" rx="7.5" ry="9.5" fill="${eye}"/>
         <circle cx="85" cy="148" r="2.8" fill="#fff"/><circle cx="121" cy="148" r="2.8" fill="#fff"/>
         <circle cx="80" cy="156" r="1.3" fill="#fff" opacity=".8"/><circle cx="116" cy="156" r="1.3" fill="#fff" opacity=".8"/>`;

    return `
    <g stroke="${line}" stroke-width="2" stroke-linejoin="round">
      <path d="M140 236 Q176 228 168 192 Q164 176 152 182" fill="none" stroke="${fur}" stroke-width="13" stroke-linecap="round"/>
      <ellipse cx="100" cy="214" rx="47" ry="42" fill="${fur}"/>
      <ellipse cx="100" cy="222" rx="26" ry="28" fill="${belly}" stroke="none"/>
      <polygon points="60,134 64,94 92,116" fill="${fur}"/>
      <polygon points="140,134 136,94 108,116" fill="${fur}"/>
      <polygon points="66,124 68,104 84,117" fill="#ffb5c5" stroke="none"/>
      <polygon points="134,124 132,104 116,117" fill="#ffb5c5" stroke="none"/>
      <ellipse cx="100" cy="150" rx="46" ry="39" fill="${fur}"/>
      <ellipse cx="80" cy="252" rx="13" ry="8" fill="${fur}"/>
      <ellipse cx="120" cy="252" rx="13" ry="8" fill="${fur}"/>
    </g>
    ${eyes}
    <ellipse cx="70" cy="166" rx="7" ry="4" fill="#ff8fa8" opacity=".45"/>
    <ellipse cx="130" cy="166" rx="7" ry="4" fill="#ff8fa8" opacity=".45"/>
    <path d="M96 163 L104 163 L100 168 Z" fill="#ff8fa8"/>
    <path d="M92 171 Q96 175 100 170 Q104 175 108 171" stroke="${isDark(fur) ? '#eee' : '#5a4050'}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <g stroke="${isDark(fur) ? '#ddd' : '#8a7080'}" stroke-width="1.2" stroke-linecap="round" opacity=".7">
      <line x1="60" y1="162" x2="40" y2="158"/><line x1="60" y1="168" x2="40" y2="170"/>
      <line x1="140" y1="162" x2="160" y2="158"/><line x1="140" y1="168" x2="160" y2="170"/>
    </g>`;
  }

  /* ---------- 正面 ---------- */
  window.cardFaceSVG = function (card) {
    const g = nextId('bg');
    const rnd = seeded(card.id);
    let dots = '';
    for (let i = 0; i < 18; i++) {
      const x = 20 + rnd() * 160, y = 20 + rnd() * 260, r = 0.6 + rnd() * 1.4;
      dots += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="#fff" opacity="${(0.3 + rnd() * 0.5).toFixed(2)}"/>`;
    }
    return `
    <svg viewBox="0 0 200 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${card.name}">
      <defs>
        <linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${card.bg[0]}"/><stop offset="1" stop-color="${card.bg[1]}"/>
        </linearGradient>
      </defs>
      <rect width="200" height="300" rx="14" fill="url(#${g})"/>
      ${dots}
      <rect x="8" y="8" width="184" height="284" rx="10" fill="none" stroke="${card.accent}" stroke-width="1.5" opacity=".7"/>
      <rect x="13" y="13" width="174" height="274" rx="7" fill="none" stroke="${card.accent}" stroke-width=".6" opacity=".45"/>
      <ellipse cx="100" cy="262" rx="58" ry="8" fill="#000" opacity=".18"/>
      ${SYMBOLS[card.symbol](card.accent)}
      ${cat(card)}
    </svg>`;
  };

  /* ---------- 牌背 ---------- */
  window.cardBackSVG = function () {
    const g = nextId('back');
    let stars = '';
    const rnd = seeded(77);
    for (let i = 0; i < 26; i++) {
      const x = 18 + rnd() * 164, y = 18 + rnd() * 264;
      stars += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(0.5 + rnd()).toFixed(1)}" fill="#f6d38a" opacity="${(0.3 + rnd() * 0.6).toFixed(2)}"/>`;
    }
    return `
    <svg viewBox="0 0 200 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="${g}" cx=".5" cy=".45" r=".75">
          <stop offset="0" stop-color="#4a3388"/><stop offset="1" stop-color="#1a1235"/>
        </radialGradient>
      </defs>
      <rect width="200" height="300" rx="14" fill="url(#${g})"/>
      ${stars}
      <rect x="8" y="8" width="184" height="284" rx="10" fill="none" stroke="#f6d38a" stroke-width="1.5" opacity=".8"/>
      <rect x="14" y="14" width="172" height="272" rx="7" fill="none" stroke="#f6d38a" stroke-width=".6" opacity=".5" stroke-dasharray="3 4"/>
      <g fill="none" stroke="#f6d38a" stroke-width="1.6">
        <circle cx="100" cy="150" r="46" opacity=".6"/>
        <circle cx="100" cy="150" r="54" opacity=".3"/>
      </g>
      <!-- 貓耳剪影 + 眼睛 -->
      <path d="M62 150 L66 104 L88 124 Q100 120 112 124 L134 104 L138 150 Q138 186 100 188 Q62 186 62 150 Z" fill="#120c26" stroke="#f6d38a" stroke-width="1.6"/>
      <ellipse cx="84" cy="150" rx="9" ry="11" fill="#f6d38a"/>
      <ellipse cx="116" cy="150" rx="9" ry="11" fill="#f6d38a"/>
      <ellipse cx="84" cy="150" rx="2.5" ry="9" fill="#120c26"/>
      <ellipse cx="116" cy="150" rx="2.5" ry="9" fill="#120c26"/>
      <path d="M100 40 A14 14 0 1 0 100 66 A17 17 0 0 1 100 40 Z" fill="#f6d38a" transform="translate(-4 0)"/>
      <polygon points="${starPoints(100, 250, 10, 4)}" fill="#f6d38a"/>
      <polygon points="${starPoints(36, 40, 5, 2)}" fill="#f6d38a" opacity=".8"/>
      <polygon points="${starPoints(164, 40, 5, 2)}" fill="#f6d38a" opacity=".8"/>
    </svg>`;
  };
})();
