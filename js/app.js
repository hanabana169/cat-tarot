/**
 * 每日可愛貓咪占卜 — 主程式
 * 完全在瀏覽器執行：不需要後端、不呼叫任何 API。
 * 抽牌結果存在 localStorage，同一天重新整理仍會看到同一張牌。
 */
(function () {
  const STORAGE_KEY = 'cat-oracle:v1';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const $ = (id) => document.getElementById(id);
  const el = {
    today: $('today-label'),
    intro: $('intro'),
    table: $('table'),
    tableHint: $('table-hint'),
    deck: $('deck'),
    result: $('result'),
    resultCard: $('result-card'),
    btnShuffle: $('btn-shuffle'),
    btnCopy: $('btn-copy'),
    countdown: $('countdown'),
    toast: $('toast')
  };

  /* ---------- 工具 ---------- */
  const sleep = (ms) => new Promise((r) => setTimeout(r, reduceMotion ? 0 : ms));

  function randInt(max) {
    // 使用瀏覽器內建的加密亂數，比 Math.random 更均勻
    const buf = new Uint32Array(1);
    (window.crypto || window.msCrypto).getRandomValues(buf);
    return buf[0] % max;
  }

  function shuffled(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = randInt(i + 1);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function todayKey(d = new Date()) {
    const p = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
  }

  function todayLabel(d = new Date()) {
    const w = ['日', '一', '二', '三', '四', '五', '六'][d.getDay()];
    return `${d.getFullYear()} 年 ${d.getMonth() + 1} 月 ${d.getDate()} 日 · 星期${w}`;
  }

  const store = {
    get() {
      try { return JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch { return null; }
    },
    set(v) {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(v)); } catch { /* 無痕模式等情況，忽略 */ }
    },
    clear() {
      try { localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
    }
  };

  function toast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.toast.classList.remove('show'), 2200);
  }

  function frontHTML(card) {
    return `${cardFaceSVG(card)}
      <span class="card-numeral">${card.numeral}</span>
      <span class="card-name">${card.name}</span>`;
  }

  /* ---------- 牌桌：建立 12 張蓋牌 ---------- */
  let order = [];       // 本次洗牌後的卡片順序
  let pickable = false;

  function buildDeck() {
    order = shuffled(CARDS);
    el.deck.innerHTML = '';
    const back = cardBackSVG();
    order.forEach((_, i) => {
      const btn = document.createElement('button');
      btn.className = 'card';
      btn.type = 'button';
      btn.setAttribute('role', 'listitem');
      btn.setAttribute('aria-label', `第 ${i + 1} 張牌`);
      btn.dataset.index = i;
      btn.innerHTML = `
        <div class="card-inner">
          <div class="card-face card-back">${back}</div>
          <div class="card-face card-front"></div>
        </div>`;
      btn.addEventListener('click', () => pick(i, btn));
      el.deck.appendChild(btn);
    });
  }

  /* ---------- 洗牌動畫 ---------- */
  async function shuffleAnimation() {
    const cards = [...el.deck.children];
    const deckBox = el.deck.getBoundingClientRect();
    const cx = deckBox.left + deckBox.width / 2;
    const cy = deckBox.top + deckBox.height / 2;

    // 計算每張牌到中央的位移
    const offsets = cards.map((c) => {
      const b = c.getBoundingClientRect();
      return { dx: cx - (b.left + b.width / 2), dy: cy - (b.top + b.height / 2) };
    });
    const stack = (c, i, extraX = 0, rot = (i % 5) - 2) =>
      (c.style.transform = `translate(${offsets[i].dx + extraX}px, ${offsets[i].dy - i * 0.6}px) rotate(${rot}deg)`);

    // 1) 先疊成一疊（不使用過場）
    cards.forEach((c, i) => {
      c.style.transition = 'none';
      c.style.opacity = '0';
      stack(c, i);
    });
    el.deck.offsetHeight; // 強制重新排版
    cards.forEach((c) => {
      c.style.transition = 'transform .35s cubic-bezier(.5,0,.3,1), opacity .4s';
      c.style.opacity = '1';
    });
    await sleep(450);

    // 2) 左右交錯切牌 3 回合
    for (let round = 0; round < 3; round++) {
      cards.forEach((c, i) => {
        const side = (i + round) % 2 === 0 ? -1 : 1;
        stack(c, i, side * (60 + randInt(30)), side * (6 + randInt(8)));
      });
      await sleep(320);
      cards.forEach((c, i) => stack(c, i, 0, randInt(7) - 3));
      await sleep(320);
    }

    // 3) 發牌：依序飛回格子位置
    cards.forEach((c, i) => {
      c.style.transition = `transform .55s cubic-bezier(.2,.8,.2,1) ${i * 55}ms`;
      c.style.transform = '';
    });
    await sleep(550 + cards.length * 55);
    cards.forEach((c) => { c.style.transition = ''; c.style.opacity = ''; });
  }

  async function startShuffle() {
    el.intro.hidden = true;
    el.table.hidden = false;
    el.tableHint.textContent = '貓咪正在洗牌中⋯';
    pickable = false;
    el.deck.classList.remove('pickable', 'has-choice');
    buildDeck();
    await shuffleAnimation();
    el.tableHint.textContent = '閉上眼深呼吸，憑直覺選一張牌 ✦';
    el.deck.classList.add('pickable');
    pickable = true;
  }

  /* ---------- 選牌 & 翻牌 ---------- */
  async function pick(index, btn) {
    if (!pickable) return;
    pickable = false;
    el.deck.classList.remove('pickable');
    el.deck.classList.add('has-choice');

    const card = order[index];
    const adviceIndex = randInt(card.advice.length);
    store.set({ date: todayKey(), cardId: card.id, adviceIndex });

    btn.querySelector('.card-front').innerHTML = frontHTML(card);
    btn.classList.add('chosen');
    el.tableHint.textContent = `你抽到了……`;
    await sleep(350);
    btn.classList.add('flipped');
    await sleep(1300);
    showResult(card, adviceIndex, true);
  }

  /* ---------- 顯示結果 ---------- */
  function showResult(card, adviceIndex, animate) {
    el.intro.hidden = true;
    el.table.hidden = true;
    el.result.hidden = false;
    el.result.classList.toggle('animate', animate && !reduceMotion);

    el.resultCard.innerHTML = `<div class="card big"><div class="card-inner"><div class="card-face card-front">${frontHTML(card)}</div></div></div>`;

    $('r-number').textContent = `No. ${card.numeral}`;
    $('r-name').textContent = card.name;
    $('r-en').textContent = card.en;
    $('r-level').textContent = card.level;
    const stars = LEVEL_STARS[card.level] || 3;
    $('r-stars').textContent = '★'.repeat(stars) + '☆'.repeat(5 - stars);
    $('r-fortune').textContent = card.fortune;
    $('r-swatch').style.background = card.color.hex;
    $('r-color').textContent = `${card.color.name}  ${card.color.hex.toUpperCase()}`;
    $('r-advice').textContent = card.advice[adviceIndex] || card.advice[0];

    document.documentElement.style.setProperty('--card-accent', card.accent);

    el.btnCopy.onclick = () => copyResult(card, adviceIndex);
    updateCountdown();
    if (animate) el.result.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }

  function updateCountdown() {
    const now = new Date();
    const midnight = new Date(now);
    midnight.setHours(24, 0, 0, 0);
    const mins = Math.ceil((midnight - now) / 60000);
    const h = Math.floor(mins / 60), m = mins % 60;
    el.countdown.textContent = `距離明天的新牌還有 ${h} 小時 ${m} 分鐘`;
  }

  async function copyResult(card, adviceIndex) {
    const text =
      `🔮 每日可愛貓咪占卜｜${todayKey()}\n` +
      `我抽到了【${card.numeral}・${card.name}】\n` +
      `今日運勢：${card.level}｜${card.fortune}\n` +
      `幸運色：${card.color.name}\n` +
      `貓咪建議：${card.advice[adviceIndex]}\n` +
      `${location.href.split('?')[0]}`;
    try {
      await navigator.clipboard.writeText(text);
      toast('已複製，快分享給朋友吧 🐾');
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      toast('已複製 🐾');
    }
  }

  /* ---------- 初始化 ---------- */
  function init() {
    el.today.textContent = todayLabel();

    // 開發測試用：網址加上 ?reset 可清除今日結果
    if (new URLSearchParams(location.search).has('reset')) {
      store.clear();
      history.replaceState(null, '', location.pathname);
    }

    const saved = store.get();
    const card = saved && saved.date === todayKey() && CARDS.find((c) => c.id === saved.cardId);
    if (card) {
      showResult(card, saved.adviceIndex, false);
    }

    el.btnShuffle.addEventListener('click', startShuffle);

    // 每分鐘更新倒數；跨過午夜自動回到抽牌畫面
    let lastDay = todayKey();
    setInterval(() => {
      if (todayKey() !== lastDay) {
        lastDay = todayKey();
        el.today.textContent = todayLabel();
        el.result.hidden = true;
        el.table.hidden = true;
        el.intro.hidden = false;
      } else if (!el.result.hidden) {
        updateCountdown();
      }
    }, 60000);
  }

  init();
})();
