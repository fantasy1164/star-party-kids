// 溪頭（12/13）：五色鳥叩叩、大學池的孟宗竹拱橋、神木、空中走廊、森林裡的小動物。
// 一樣是軟膠玩具質感，不描黑邊。角色 160×170；小圖 100×100。
const S = (inner, vb = '0 0 100 100') => `<svg viewBox="${vb}" width="100%" height="100%">${inner}</svg>`;
const eyes = (x1, x2, y, r = 6) => `<circle cx="${x1}" cy="${y}" r="${r}" fill="#2a2f3a"/><circle cx="${x2}" cy="${y}" r="${r}" fill="#2a2f3a"/><circle cx="${x1 + 2}" cy="${y - 2}" r="${r / 3}" fill="#fff"/><circle cx="${x2 + 2}" cy="${y - 2}" r="${r / 3}" fill="#fff"/>`;
const smile = (x, y, w = 10) => `<path d="M${x - w} ${y} Q${x} ${y + w * 0.8} ${x + w} ${y}" stroke="#2a2f3a" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
const blush = (x1, x2, y) => `<ellipse cx="${x1}" cy="${y}" rx="7" ry="4" fill="#ff8fa3" opacity=".6"/><ellipse cx="${x2}" cy="${y}" rx="7" ry="4" fill="#ff8fa3" opacity=".6"/>`;
const shadow = '<ellipse cx="80" cy="160" rx="44" ry="9" fill="#000" opacity=".08"/>';

// 叩叩：玩具五色鳥（台灣擬啄木）——綠身體、頭上藍黃紅黑五種顏色、粗粗的大嘴，叫聲像敲木魚「叩叩叩」
export const koukouSvg = () => S(`${shadow}
  <path d="M48 146 L40 160 M60 148 L58 162 M100 148 L102 162 M112 146 L120 160" stroke="#c98b5e" stroke-width="5" stroke-linecap="round"/>
  <path d="M120 118 Q150 128 150 150 Q132 140 116 134Z" fill="#3f9f5a"/>
  <ellipse cx="80" cy="116" rx="46" ry="36" fill="#5fcf7e"/><ellipse cx="80" cy="126" rx="30" ry="22" fill="#9be38a"/>
  <path d="M34 112 Q40 92 58 96 Q48 116 52 140 Q36 132 34 112Z" fill="#3f9f5a"/><path d="M126 112 Q120 92 102 96 Q112 116 108 140 Q124 132 126 112Z" fill="#3f9f5a"/>
  <circle cx="80" cy="60" r="38" fill="#5fcf7e"/>
  <path d="M46 46 Q80 14 114 46 Q98 34 80 34 Q62 34 46 46Z" fill="#3ea8e0"/>
  <path d="M50 52 Q80 30 110 52" stroke="#ffd23f" stroke-width="7" fill="none"/>
  <path d="M44 66 Q50 56 58 60" stroke="#2a2f3a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M116 66 Q110 56 102 60" stroke="#2a2f3a" stroke-width="6" fill="none" stroke-linecap="round"/>
  ${eyes(66, 94, 64, 6)}${blush(56, 104, 80)}
  <path d="M66 78 Q80 70 94 78 L88 92 Q80 96 72 92Z" fill="#ffd23f"/><path d="M68 80 Q80 76 92 80" stroke="#c9a12a" stroke-width="2" fill="none"/>
  <path d="M64 96 Q80 106 96 96" stroke="#ff4a4a" stroke-width="7" fill="none" stroke-linecap="round"/>`, '0 0 160 170');

export const XT_ICON = S(`<path d="M8 74 Q50 30 92 74" stroke="#c9b06a" stroke-width="7" fill="none"/><path d="M8 74 Q50 40 92 74" stroke="#a9904a" stroke-width="4" fill="none"/>${[20, 32, 44, 56, 68, 80].map((x) => `<path d="M${x} ${(74 - Math.sin(((x - 8) / 84) * Math.PI) * 36).toFixed(1)} V80" stroke="#a9904a" stroke-width="2.5"/>`).join('')}<path d="M0 82 Q25 76 50 82 T100 82 V100 H0Z" fill="#5ec3ee"/><path d="M14 22 L22 6 L30 22Z M70 20 L78 4 L86 20Z" fill="#2f7f55"/>`);

// 竹子（一節一節），用在竹橋關卡：一根竹竿，轉成不同角度
export const bamboo = (len = 120) => `<svg viewBox="0 0 ${len} 24" width="100%" height="100%" preserveAspectRatio="none"><rect x="0" y="4" width="${len}" height="16" rx="8" fill="#c9b06a"/><rect x="0" y="4" width="${len}" height="6" rx="3" fill="#e3cf8a"/>${[...Array(Math.floor(len / 30))].map((_, i) => `<rect x="${(i + 1) * 30 - 2}" y="3" width="4" height="18" rx="2" fill="#a9904a"/>`).join('')}</svg>`;

export const XT = {
  // 神木（躺下來休息的紅檜，樹幹裡面是空的）
  logSide: S('<ellipse cx="50" cy="80" rx="46" ry="8" fill="#000" opacity=".12"/><rect x="6" y="40" width="80" height="38" rx="14" fill="#8a5a3a"/><path d="M14 48 H76 M10 58 H80 M16 68 H74" stroke="#6f4528" stroke-width="3"/><ellipse cx="88" cy="59" rx="12" ry="20" fill="#b9875e"/><ellipse cx="88" cy="59" rx="7" ry="13" fill="#5a3a22"/><path d="M30 40 Q34 28 44 26 Q42 34 38 40Z" fill="#5fcf7e"/>'),
  // 從上面看的樹幹切面（圍神木的圈圈）
  stump: S(`<circle cx="50" cy="50" r="46" fill="#8a5a3a"/>${[38, 30, 22, 14].map((r, i) => `<circle cx="50" cy="50" r="${r}" fill="none" stroke="${i % 2 ? "#a8744c" : "#6f4528"}" stroke-width="3"/>`).join("")}<circle cx="50" cy="50" r="8" fill="#5a3a22"/>`),
  sapling: S('<path d="M50 92 V54" stroke="#6f4528" stroke-width="5"/><path d="M50 60 Q30 54 26 38 Q44 40 50 60Z M50 52 Q70 46 74 30 Q56 32 50 52Z" fill="#5fcf7e"/><path d="M30 92 H70" stroke="#8a5a3a" stroke-width="6" stroke-linecap="round"/>'),
  ginkgo: S('<path d="M50 90 V56" stroke="#8a5a3a" stroke-width="5"/><path d="M50 58 L24 22 Q50 8 76 22Z" fill="#ffd23f"/><path d="M50 58 L50 18" stroke="#e0b520" stroke-width="3"/>'),
  cedar: S('<rect x="46" y="70" width="8" height="26" fill="#6f4528"/><path d="M50 4 L72 40 H60 L78 70 H22 L40 40 H28Z" fill="#2f7f55"/>'),
  // 森林裡的小動物（聽叫聲找）
  wuse: S('<ellipse cx="50" cy="60" rx="26" ry="22" fill="#5fcf7e"/><circle cx="50" cy="36" r="20" fill="#5fcf7e"/><path d="M32 30 Q50 14 68 30" fill="#3ea8e0"/><path d="M34 34 Q50 22 66 34" stroke="#ffd23f" stroke-width="4" fill="none"/><circle cx="43" cy="36" r="3.5" fill="#2a2f3a"/><circle cx="57" cy="36" r="3.5" fill="#2a2f3a"/><path d="M42 44 Q50 40 58 44 L54 52 H46Z" fill="#ffd23f"/><path d="M42 54 Q50 58 58 54" stroke="#ff4a4a" stroke-width="4" fill="none"/><path d="M40 82 V92 M60 82 V92" stroke="#c98b5e" stroke-width="3"/>'),
  huamei: S('<ellipse cx="46" cy="60" rx="24" ry="18" fill="#a9927a"/><path d="M68 58 Q90 54 94 66 Q80 66 68 64Z" fill="#8a7460"/><circle cx="40" cy="40" r="16" fill="#a9927a"/><path d="M32 28 Q36 8 46 20 Q42 24 40 30Z" fill="#8a7460"/><circle cx="36" cy="40" r="3" fill="#2a2f3a"/><path d="M24 42 L14 44 L24 46Z" fill="#3a3550"/><path d="M30 46 Q38 50 46 46" stroke="#fff" stroke-width="3" fill="none"/><path d="M40 76 V90 M52 76 V90" stroke="#c98b5e" stroke-width="3"/>'),
  squirrel: S('<path d="M64 80 Q96 70 86 34 Q80 18 66 24 Q80 40 70 60 Q66 70 58 72Z" fill="#a9744f"/><ellipse cx="44" cy="64" rx="20" ry="18" fill="#c98b5e"/><ellipse cx="44" cy="70" rx="12" ry="10" fill="#e8835a"/><circle cx="38" cy="40" r="14" fill="#c98b5e"/><path d="M30 28 L28 18 L36 26Z M44 26 L48 16 L50 28Z" fill="#a9744f"/><circle cx="34" cy="40" r="3" fill="#2a2f3a"/><circle cx="26" cy="44" r="2.4" fill="#3a3040"/><ellipse cx="40" cy="56" rx="7" ry="5" fill="#8a5a32"/>'),
  frog: S('<ellipse cx="50" cy="66" rx="30" ry="20" fill="#c98b5e"/><circle cx="34" cy="46" r="11" fill="#c98b5e"/><circle cx="66" cy="46" r="11" fill="#c98b5e"/><circle cx="34" cy="45" r="5" fill="#2a2f3a"/><circle cx="66" cy="45" r="5" fill="#2a2f3a"/><path d="M36 68 Q50 76 64 68" stroke="#6f4528" stroke-width="3" fill="none"/><path d="M22 80 Q12 86 10 92 M78 80 Q88 86 90 92" stroke="#c98b5e" stroke-width="6" stroke-linecap="round"/><path d="M28 54 L40 58 M72 54 L60 58" stroke="#6f4528" stroke-width="3"/>'),
  // 空中走廊、森林規矩
  walkOk: S(`<rect x="4" y="66" width="92" height="8" fill="#a9744f"/>${[10, 34, 58, 82].map((x) => `<rect x="${x}" y="40" width="4" height="30" fill="#8a5a32"/>`).join("")}<path d="M4 42 H96" stroke="#8a5a32" stroke-width="4"/><circle cx="46" cy="24" r="9" fill="#ffd9b8"/><rect x="38" y="33" width="16" height="22" rx="6" fill="#4a78c2"/><path d="M52 38 L64 42" stroke="#ffd9b8" stroke-width="5" stroke-linecap="round"/><path d="M42 55 L40 66 M50 55 L54 66" stroke="#ffd9b8" stroke-width="5" stroke-linecap="round"/>`),
  quiet: S('<circle cx="50" cy="50" r="30" fill="#ffd9b8"/><circle cx="40" cy="44" r="3.5" fill="#2a2f3a"/><circle cx="60" cy="44" r="3.5" fill="#2a2f3a"/><path d="M50 52 V72" stroke="#ffd9b8" stroke-width="8" stroke-linecap="round"/><path d="M50 52 V72" stroke="#e8b48a" stroke-width="2"/><path d="M78 26 q8 -8 16 0 M80 16 l4 -8" stroke="#5fcf7e" stroke-width="3" fill="none"/>'),
  trashHome: S('<path d="M30 40 H70 L66 90 H34Z" fill="#46b46a"/><path d="M26 40 H74" stroke="#3a8a54" stroke-width="5" stroke-linecap="round"/><path d="M42 40 Q42 24 50 24 Q58 24 58 40" stroke="#3a8a54" stroke-width="4" fill="none"/><path d="M76 70 L94 52 L94 88Z" fill="#7aa0c8"/>'),
  shake: S('<rect x="4" y="66" width="92" height="8" fill="#a9744f" transform="rotate(-6 50 70)"/><path d="M4 46 H96" stroke="#8a5a32" stroke-width="4" transform="rotate(-6 50 46)"/><circle cx="50" cy="24" r="9" fill="#ffd9b8"/><rect x="42" y="33" width="16" height="22" rx="6" fill="#ff8fb8"/><path d="M44 38 L28 30 M58 38 L74 30" stroke="#ffd9b8" stroke-width="5" stroke-linecap="round"/><path d="M14 20 q-6 6 0 12 M86 20 q6 6 0 12" stroke="#ff4a4a" stroke-width="3" fill="none"/>'),
  throwDown: S('<rect x="4" y="30" width="92" height="8" fill="#a9744f"/><circle cx="40" cy="12" r="8" fill="#ffd9b8"/><path d="M46 16 L62 26" stroke="#ffd9b8" stroke-width="5" stroke-linecap="round"/><rect x="64" y="54" width="12" height="16" rx="3" fill="#ff8a3d" transform="rotate(25 70 62)"/><path d="M70 44 V52 M66 48 L70 52 L74 48" stroke="#ff4a4a" stroke-width="3" fill="none"/><path d="M10 96 L30 70 L50 96 M50 96 L70 74 L90 96" fill="#2f7f55"/>'),
  pickFlower: S(`<path d="M30 90 V56" stroke="#4fbf6e" stroke-width="4"/>${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="${30 + 10 * Math.cos(a * Math.PI / 180)}" cy="${48 + 10 * Math.sin(a * Math.PI / 180)}" rx="7" ry="5" fill="#ff8fb8" transform="rotate(${a} ${30 + 10 * Math.cos(a * Math.PI / 180)} ${48 + 10 * Math.sin(a * Math.PI / 180)})"/>`).join("")}<circle cx="30" cy="48" r="5" fill="#ffd23f"/><path d="M76 30 Q60 40 44 46" stroke="#ffd9b8" stroke-width="7" stroke-linecap="round"/><path d="M36 60 L46 52" stroke="#ff4a4a" stroke-width="3"/>`),
  feed: S('<circle cx="30" cy="40" r="10" fill="#ffd9b8"/><path d="M38 46 L56 56" stroke="#ffd9b8" stroke-width="6" stroke-linecap="round"/><rect x="54" y="50" width="14" height="10" rx="3" fill="#ffb627"/><ellipse cx="78" cy="74" rx="14" ry="12" fill="#c98b5e"/><circle cx="72" cy="60" r="8" fill="#c98b5e"/><path d="M88 78 Q98 60 90 50" stroke="#a9744f" stroke-width="7" fill="none" stroke-linecap="round"/>'),
};
