/**
 * 12 張原創「神秘貓咪」卡片資料
 * 想換文案、顏色或加牌，只要改這個檔案即可。
 *
 * fur    : 貓咪毛色
 * accent : 卡面主題色
 * symbol : 卡面上方的神秘符號（對應 art.js 中的繪圖函式）
 * level  : 運勢等級（大吉 / 中吉 / 小吉 / 吉 / 末吉）
 * advice : 建議會依日期從中挑一句，讓同一張牌每天說的話不完全一樣
 */
const CARDS = [
  {
    id: 1, numeral: 'I', name: '月光守夜貓', en: 'The Moon Watcher',
    symbol: 'moon', fur: '#f4ece2', accent: '#b9a7ff', bg: ['#2a2350', '#4b3d8f'],
    level: '大吉',
    fortune: '直覺特別敏銳的一天。夜裡想到的點子，白天實行起來會出奇順利。',
    color: { name: '月光銀', hex: '#cfd6e6' },
    advice: [
      '睡前寫下三件讓你開心的小事，好運會悄悄累積。',
      '相信第一個浮現的念頭，它比你想得更聰明。',
      '今晚抬頭看看月亮，許一個小小的願望吧。'
    ]
  },
  {
    id: 2, numeral: 'II', name: '星塵旅貓', en: 'The Stardust Wanderer',
    symbol: 'star', fur: '#ffd9a8', accent: '#ffd36b', bg: ['#1d2a4d', '#3a4f8a'],
    level: '中吉',
    fortune: '適合嘗試新路線、新餐廳或新歌單。小小的冒險會帶來意外的驚喜。',
    color: { name: '星光金', hex: '#f5c84c' },
    advice: [
      '換一條路回家，說不定會遇見可愛的東西。',
      '把「下次再說」的事情，挑一件今天就做。',
      '對陌生的貓咪（或人）微笑一下吧。'
    ]
  },
  {
    id: 3, numeral: 'III', name: '水晶預言貓', en: 'The Crystal Seer',
    symbol: 'crystal', fur: '#d8d2e8', accent: '#8fd6ff', bg: ['#1f2f4a', '#2f5c7a'],
    level: '吉',
    fortune: '事情的輪廓會越來越清楚。原本猶豫的選擇，答案其實已經在心裡了。',
    color: { name: '冰晶藍', hex: '#8fd6ff' },
    advice: [
      '先別急著下結論，多觀察一天會看得更清楚。',
      '整理一下桌面或手機相簿，思緒也會跟著變清爽。',
      '問問自己：如果不怕失敗，我會怎麼選？'
    ]
  },
  {
    id: 4, numeral: 'IV', name: '魔法書貓', en: 'The Spellbook Keeper',
    symbol: 'book', fur: '#c9a27e', accent: '#e3a6ff', bg: ['#33203f', '#5e3570'],
    level: '中吉',
    fortune: '學習運旺盛！看書、上課、研究新技能都特別容易吸收。',
    color: { name: '魔藥紫', hex: '#a974d9' },
    advice: [
      '花十五分鐘學一件新東西，貓咪會為你驕傲。',
      '把今天學到的事情講給別人聽，記得更牢。',
      '翻開一本很久沒讀的書，隨便一頁可能就是提示。'
    ]
  },
  {
    id: 5, numeral: 'V', name: '暖陽午睡貓', en: 'The Sunbather',
    symbol: 'sun', fur: '#ffb877', accent: '#ffcf70', bg: ['#4a2a1f', '#8a4f2f'],
    level: '大吉',
    fortune: '能量滿滿、人緣極佳的一天。你的笑容會讓身邊的人也亮起來。',
    color: { name: '暖陽橘', hex: '#ff9f43' },
    advice: [
      '找個有陽光的位置待五分鐘，像貓一樣伸個懶腰。',
      '主動稱讚一個人，好心情會加倍回到你身上。',
      '今天適合做那件一直想做、但需要一點勇氣的事。'
    ]
  },
  {
    id: 6, numeral: 'VI', name: '命運毛線貓', en: 'The Wheel of Yarn',
    symbol: 'wheel', fur: '#9aa0a8', accent: '#ff9db8', bg: ['#2b2240', '#5a3a66'],
    level: '小吉',
    fortune: '計畫可能會臨時變動，但轉個彎反而遇到更好的安排。',
    color: { name: '毛線粉', hex: '#ff9db8' },
    advice: [
      '保留一點彈性時間，留給意料之外的好事。',
      '打結的事情先放著，喝杯茶再回來解就容易多了。',
      '順其自然，貓咪也不會跟毛線球硬碰硬。'
    ]
  },
  {
    id: 7, numeral: 'VII', name: '雲朵夢境貓', en: 'The Dream Drifter',
    symbol: 'cloud', fur: '#ffffff', accent: '#b7d4ff', bg: ['#25305a', '#4a5f9c'],
    level: '吉',
    fortune: '想像力豐富，適合創作、規劃或發呆。放空也是一種充電。',
    color: { name: '雲霧白', hex: '#eef3ff' },
    advice: [
      '允許自己有一段什麼都不做的時間。',
      '把腦中的畫面隨手畫下來，不用畫得好看。',
      '今晚早點睡，夢裡可能有重要的訊息。'
    ]
  },
  {
    id: 8, numeral: 'VIII', name: '祕密鑰匙貓', en: 'The Keyholder',
    symbol: 'key', fur: '#3a3a44', accent: '#f2c46d', bg: ['#1c1c2e', '#3b3560'],
    level: '中吉',
    fortune: '卡關的事情找到突破口。一句話、一個人或一封訊息就是那把鑰匙。',
    color: { name: '古銅金', hex: '#c9973f' },
    advice: [
      '主動問一個問題，答案比你想像中更近。',
      '回覆那封一直擱著的訊息吧。',
      '試著從反方向思考，門可能就打開了。'
    ]
  },
  {
    id: 9, numeral: 'IX', name: '燭光守護貓', en: 'The Candle Guardian',
    symbol: 'candle', fur: '#e9d3b5', accent: '#ffb36b', bg: ['#2e1f2b', '#5a3346'],
    level: '小吉',
    fortune: '步調稍慢沒關係，穩穩地前進就會看見光。適合照顧自己。',
    color: { name: '燭火琥珀', hex: '#ffb36b' },
    advice: [
      '今天對自己溫柔一點，累了就休息。',
      '泡個熱飲，好好吃一頓飯。',
      '把待辦清單砍半，只做最重要的那幾件。'
    ]
  },
  {
    id: 10, numeral: 'X', name: '星座占星貓', en: 'The Stargazer',
    symbol: 'constellation', fur: '#6b5a7a', accent: '#a9f0ff', bg: ['#14203d', '#2b3f73'],
    level: '吉',
    fortune: '人際之間的連結特別順暢，適合聯絡老朋友或認識新夥伴。',
    color: { name: '夜空藍', hex: '#3d5a9e' },
    advice: [
      '傳訊息給一個好久沒聊的朋友吧。',
      '和別人合作，會比一個人做得更好。',
      '把感謝說出口，星星會連成一條線。'
    ]
  },
  {
    id: 11, numeral: 'XI', name: '小魚寶藏貓', en: 'The Treasure Fisher',
    symbol: 'fish', fur: '#f0a35e', accent: '#7fe0c4', bg: ['#14333a', '#22606a'],
    level: '大吉',
    fortune: '財運與小確幸同時到來！可能撿到優惠、收到小禮物或被請客。',
    color: { name: '薄荷綠', hex: '#7fe0c4' },
    advice: [
      '留意身邊的小優惠，貓咪幫你聞到了。',
      '花一點小錢犒賞自己，但別超出預算喔。',
      '把好運分享出去，請朋友喝杯飲料吧。'
    ]
  },
  {
    id: 12, numeral: 'XII', name: '時光沙漏貓', en: 'The Hourglass Sage',
    symbol: 'hourglass', fur: '#d9c4a5', accent: '#f6d38a', bg: ['#2a2433', '#4d4160'],
    level: '末吉',
    fortune: '事情需要一點時間醞釀，現在播下的種子，之後會慢慢發芽。',
    color: { name: '沙漏米', hex: '#e8d3a8' },
    advice: [
      '耐心等待，好事正在路上。',
      '今天適合打基礎，而不是衝刺。',
      '回頭看看一年前的自己，你已經進步很多了。'
    ]
  }
];

/** 運勢等級對應的星星數 */
const LEVEL_STARS = { '大吉': 5, '中吉': 4, '吉': 3, '小吉': 3, '末吉': 2 };
