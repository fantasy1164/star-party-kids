// 溪頭（12/13）：五色鳥叩叩
//   搭竹橋過大學池：照虛線斜斜的方向，選對角度的孟宗竹，一根一根搭成拱橋（愷愷的空間）；搭好了一步一步慢慢走過去
//   聽叫聲找動物：五色鳥「叩叩叩」、冠羽畫眉的口哨、赤腹松鼠「嘰嘰嘰」、梭德氏赤蛙「啾啾」，轉一轉找出是誰（岳岳的聽覺＋愷愷的觀察）
//   手牽手量神木：溪頭神木樹圍 16 公尺，要 12 個小朋友手牽手才圍得起來（愷愷一個一個數；岳岳「每組幾個，要幾組」）
//     ——神木 2016 年倒下了，樹幹留在原地躺著休息，旁邊用它的枝條種出了小神木。
//   空中走廊＋森林規矩：走廊在樹頂上，最高 22.6 公尺（大約八層樓）
import { runRoom } from './room-base.js';
import { sortGame, roundDots } from './kit.js';
import { createDiorama } from '../engine/diorama.js';
import { wait, shuffle, pick } from '../core/dom.js';
import { sfx, playNote, think } from '../core/audio.js';
import { turnsOn, callTurn, nextTurn, levelNow, whoseTurn, turnTo } from '../core/turns.js';
import { setHint } from '../core/session.js';
import { shanSvg, kidSvg } from '../art/stars.js';
import { itemSvg } from '../art/town.js';
import { numSvg } from '../art/more.js';
import { koukouSvg, XT, bamboo } from '../art/xitou.js';
import { AIR } from '../art/far.js';
import * as M from '../core/mult.js';

const hello = (ph) => `xt_hello_${ph === 'night' ? 'evening' : ph === 'morning' ? 'morning' : 'day'}`;
const hardSolo = (R) => R.members.length === 1 && R.members[0] === 'yy';
const easyNow = (R) => levelNow(R.profile) === 'easy';
const KK = () => koukouSvg();
const who = (R) => (turnsOn() ? whoseTurn() : R.members[0]) || 'yy';

// 點對、點錯（說明）、錯兩次發亮
function tapRound(R, el, { right, onWrong, onRight }) {
  return R.race(new Promise((resolve) => {
    let wrongs = 0;
    const h = async (e) => {
      const b = e.target.closest('button');
      if (!b || b.disabled) return;
      e.stopPropagation();
      if (right(b)) { el.removeEventListener('pointerdown', h); await onRight?.(b); resolve(b); return; }
      sfx('soft');
      wrongs++;
      onWrong?.(b, wrongs);
    };
    el.addEventListener('pointerdown', h);
  }));
}

export function mountXitou(root, app) {
  return runRoom(root, app, {
    id: 'xitou', host: 'koukou', back: 'town',
    build() {
      const dio = createDiorama({ w: 760, d: 620, walls: false, zoom: 0.9, cy: 0.6, base: '#5aa84a', rim: 24, skirt: '#4f9a44', horizon: 'mountain',
        floorCss: 'background: radial-gradient(ellipse 30% 26% at 26% 68%, #5ec3ee 0 92%, #9be38a 94%), linear-gradient(#7cc46a, #8fd36a)' });
      // 大學池上的孟宗竹拱橋（一節一節往上再往下）
      for (let i = 0; i <= 10; i++) {
        const k = i / 10, z = Math.sin(k * Math.PI) * 70;
        dio.addBox({ x: 70 + i * 22, y: 410, z, w: 24, d: 30, h: 6, color: i % 2 ? '#c9b06a' : '#d8c27c' });
      }
      [70, 290].forEach((x) => dio.addBox({ x, y: 404, w: 10, d: 42, h: 30, color: '#a9904a' }));
      // 柳杉林、銀杏、躺著休息的神木和小神木、後面高高的空中走廊
      for (const [x, y] of [[430, 140], [520, 100], [620, 150], [700, 260], [460, 300], [700, 420]]) dio.addSprite({ x, y, w: 90, h: 160, shadow: 0.5, html: XT.cedar });
      for (const [x, y] of [[60, 120], [150, 90], [240, 140]]) dio.addSprite({ x, y, w: 80, h: 110, shadow: 0.4, html: XT.ginkgo });
      dio.addSprite({ x: 560, y: 470, w: 200, h: 140, shadow: 0.2, html: XT.logSide });
      dio.addSprite({ x: 660, y: 540, w: 60, h: 70, shadow: 0.2, html: XT.sapling });
      dio.addBox({ x: 380, y: 30, z: 150, w: 360, d: 18, h: 8, color: '#a9744f' });
      [400, 520, 640, 720].forEach((x) => dio.addBox({ x, y: 34, w: 10, d: 10, h: 150, color: '#8a8fa0' }));
      const koukou = dio.addSprite({ x: 400, y: 470, w: 130, h: 138, html: koukouSvg(), shadow: 0.5, tap: 'koukou' });
      const shan = dio.addSprite({ x: 380, y: 580, w: 100, h: 114, html: shanSvg(), shadow: 0.7, tap: 'shan' });
      return { dio, chars: { koukou, shan } };
    },
    music: () => 'forest',
    lines: { hello, pick: 'xt_pick', next: 'xt_next', allDone: [['koukou', 'xt_all_done'], ['shan', 'xt_all_done']] },
    games: [
      { id: 'bridge', icon: `<svg viewBox="0 0 100 100"><path d="M8 74 Q50 30 92 74" stroke="#c9b06a" stroke-width="9" fill="none"/><path d="M0 84 Q25 78 50 84 T100 84 V100 H0Z" fill="#5ec3ee"/></svg>`, marker: { x: 180, y: 420, z: 170 }, run: bridgeGame },
      { id: 'birds', icon: XT.wuse, marker: { x: 520, y: 120, z: 230 }, run: birdGame },
      { id: 'tree', icon: XT.stump, marker: { x: 600, y: 480, z: 150 }, run: treeGame },
      { id: 'skywalk', icon: XT.walkOk, marker: { x: 560, y: 40, z: 270 }, run: (R) => sortGame(R, {
        host: 'koukou', hostSvg: KK(), intro: 'xt_sw_go',
        bins: [{ id: 'good', html: itemSvg('good') }, { id: 'bad', html: itemSvg('bad') }],
        items: shuffle([
          { k: 'walk', bin: 'good', html: XT.walkOk }, { k: 'quiet', bin: 'good', html: XT.quiet }, { k: 'trash', bin: 'good', html: XT.trashHome },
          { k: 'shake', bin: 'bad', html: XT.shake }, { k: 'throw', bin: 'bad', html: XT.throwDown }, { k: 'flower', bin: 'bad', html: XT.pickFlower },
          ...(hardSolo(R) ? [{ k: 'feed', bin: 'bad', html: XT.feed }] : []),
        ]),
        wrong: (it) => `xt_sw_${it.k}`, done: 'xt_sw_done' }) },
    ],
    playful(name, R) { if (name === 'koukou') { sfx('call_wuse'); R.hop(R.set.chars.koukou.el); R.say('koukou', 'koukou_hi'); return true; } return false; },
  });
}

// ---- 搭竹橋：照虛線的斜度，選角度一樣的竹子，從左到右搭成拱橋；搭好了一步一步走過去 ----
async function bridgeGame(R) {
  const { say, chk } = R;
  const P = R.panel('bridgepanel', { host: 'koukou', hostSvg: KK() });
  const el = P.el;
  const easy = easyNow(R) || R.members.includes('kk');
  const n = easy ? 4 : 6;
  // 拱橋：從 (150, 380) 到 (790, 380)，最高的地方 y = 200
  const X0 = 150, X1 = 790, Y0 = 380, H = 180;
  const ptAt = (u) => [X0 + (X1 - X0) * u, Y0 - 4 * H * u * (1 - u)];
  const segs = [...Array(n)].map((_, i) => {
    const [ax, ay] = ptAt(i / n), [bx, by] = ptAt((i + 1) / n);
    return { cx: (ax + bx) / 2, cy: (ay + by) / 2, len: Math.hypot(bx - ax, by - ay), ang: Math.round((Math.atan2(by - ay, bx - ax) * 180) / Math.PI) };
  });
  try {
    el.innerHTML = `<div class="br-water"></div><div class="br-bank l"></div><div class="br-bank r"></div>
      ${segs.map((s, i) => `<i class="br-slot" data-i="${i}" style="left:${s.cx - s.len / 2}px;top:${s.cy - 12}px;width:${s.len}px;transform:rotate(${s.ang}deg)"></i>`).join('')}
      <div class="br-tray">${shuffle(segs.map((s, i) => i)).map((i) => `<button class="br-pole" data-i="${i}"><i style="transform:rotate(${segs[i].ang}deg)">${bamboo(120)}</i></button>`).join('')}</div>
      <div class="br-kid"></div><button class="br-step">${XT.walkOk}</button>`;
    const slots = [...el.querySelectorAll('.br-slot')], tray = el.querySelector('.br-tray'), kid = el.querySelector('.br-kid'), stepBtn = el.querySelector('.br-step');
    await say('koukou', 'xt_br_go');
    chk();
    if (R.members.includes('kk') && turnsOn()) await turnTo('kk'); else await callTurn();
    chk();
    for (let k = 0; k < n; k++) {
      slots.forEach((s, i) => s.classList.toggle('now', i === k));
      const right = tray.querySelector(`[data-i="${k}"]`);
      setHint(() => right);
      let lastSay = 0;
      await tapRound(R, tray, {
        right: (b) => b === right,
        onWrong: (b, w) => { R.hop(b); if (Date.now() - lastSay > 3500) { lastSay = Date.now(); say('koukou', 'xt_br_wrong'); } if (w >= 2 || (easy && w >= 1)) right.classList.add('glowy-2d'); },
        onRight: async (b) => {
          b.remove();
          const s = segs[k], sl = slots[k];
          sl.innerHTML = bamboo(Math.round(s.len));
          sl.classList.remove('now'); sl.classList.add('on');
          sfx('knock');
          playNote(['C5', 'D5', 'E5', 'G5', 'A5', 'C6'][k], 'marimba', 0.25);
          R.burstAt(sl, { n: 8, colors: ['#e3cf8a', '#fff'] });
        },
      });
      chk();
      if (turnsOn() && !R.members.includes('kk') && k % 2 === 1) await nextTurn({ say: false });
    }
    sfx('sparkle');
    el.classList.add('built');
    // 走過去：點一下走一步（慢慢走、扶欄杆）
    if (R.members.includes('yy') && R.members.length > 1 && turnsOn()) await turnTo('yy');
    kid.innerHTML = kidSvg(who(R), ['shirt', 'pants']);
    const steps = 6;
    let s = 0;
    const place = () => { const [x, y] = ptAt(s / steps); kid.style.transform = `translate(${x - 40}px, ${y - 140}px)`; };
    place();
    kid.classList.add('show');
    stepBtn.classList.add('show', 'glowy-2d');
    setHint(() => stepBtn);
    say('koukou', 'xt_br_walk');
    await R.race(new Promise((resolve) => {
      stepBtn.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        if (s >= steps) return;
        s++;
        stepBtn.classList.remove('glowy-2d');
        sfx('tap');
        playNote(['C5', 'D5', 'E5', 'G5', 'A5', 'C6'][s - 1], 'musicbox', 0.22);
        place();
        if (s >= steps) resolve();
      });
    }));
    chk();
    sfx('fanfare');
    R.burstAt(kid, { n: 22, stars: true });
    await say('koukou', 'xt_br_done');
    await wait(300);
  } finally { setHint(null); P.close(); }
}

// ---- 聽叫聲找動物：轉一轉，找出是誰在叫 ----
// 點錯了，那隻動物會叫出自己的聲音（比一比，不一樣）；愷愷（easy）叫完那隻會動一動
const ANIMALS = [
  { id: 'wuse', html: XT.wuse, call: 'call_wuse', x: 470, y: 150, z: 120 },
  { id: 'huamei', html: XT.huamei, call: 'call_huamei', x: 300, y: 330, z: 0 },
  { id: 'squirrel', html: XT.squirrel, call: 'call_squirrel', x: 640, y: 60, z: 0, hidden: true },
  { id: 'frog', html: XT.frog, call: 'call_frog', x: 120, y: 560, z: 0 },
];
async function birdGame(R) {
  const { dio, say, chk, race, root } = R;
  const order = shuffle(ANIMALS.slice()).slice(0, hardSolo(R) ? 4 : 3);
  const sprites = {};
  for (const a of ANIMALS) sprites[a.id] = dio.addSprite({ x: a.x, y: a.y, z: a.z, w: 100, h: 100, html: a.html, shadow: 0.4, tap: `ani:${a.id}`, cls: 'findable' });
  const spk = document.createElement('button');
  spk.className = 'xt-speaker ui';
  spk.innerHTML = AIR.speaker;
  root.appendChild(spk);
  let cur = null, timer = 0;
  const call = () => { if (!cur) return; sfx(cur.call); if (easyNow(R)) R.hop(sprites[cur.id].el); };
  spk.addEventListener('pointerdown', (e) => { e.stopPropagation(); call(); });
  try {
    await say('koukou', 'xt_bd_go');
    chk();
    await callTurn();
    chk();
    for (let r = 0; r < order.length; r++) {
      cur = order[r];
      call();
      clearInterval(timer);
      timer = setInterval(call, 9000);   // 一直沒找到：再叫一次
      setHint(() => sprites[cur.id].el);
      think(true);
      await race(new Promise((resolve) => {
        let wrongs = 0;
        const off = R.listen(async (name) => {
          if (!name.startsWith('ani:')) return;
          const id = name.slice(4);
          if (id !== cur.id) {
            const a = ANIMALS.find((x) => x.id === id);
            R.hop(sprites[id].el);
            sfx(a.call);   // 聽聽看，牠的聲音不一樣
            if (++wrongs === 1) say('koukou', 'xt_bd_not');
            if (wrongs >= 2) sprites[cur.id].el.classList.add('glowy-2d');
            return;
          }
          off();
          think(false);
          clearInterval(timer);
          sprites[id].el.classList.remove('glowy-2d');
          R.hop(sprites[id].el, 'hop');
          sfx('sparkle');
          R.burstAt(sprites[id].el, { n: 14, stars: true });
          await say('koukou', `xt_bd_${id}`);
          resolve();
        });
      }));
      chk();
      if (turnsOn() && r < order.length - 1) await nextTurn({ say: false });
    }
    sfx('fanfare');
    await say('koukou', 'xt_bd_done');
    await wait(300);
  } finally { clearInterval(timer); think(false); setHint(null); spk.remove(); Object.values(sprites).forEach((s) => s.remove()); }
}

// ---- 手牽手量神木 ----
// 樹圍 16 公尺 ≈ 12 個小朋友手牽手。愷愷：一個一個點，數到 12。岳岳：「每組 g 個，要幾組？」選好再一組一組排排看
async function treeGame(R) {
  const { say, chk } = R;
  const P = R.panel('xtreepanel', { host: 'koukou', hostSvg: KK() });
  const el = P.el;
  const N = 12, cx = 470, cy = 320, rad = 230;
  const kids = R.members.length ? R.members : ['yy'];
  try {
    el.innerHTML = `<div class="tr-trunk">${XT.stump}</div>${[...Array(N)].map((_, i) => { const a = (i / N) * Math.PI * 2 - Math.PI / 2; return `<button class="tr-spot" data-i="${i}" style="left:${cx + rad * Math.cos(a) - 40}px;top:${cy + rad * Math.sin(a) - 40}px"><b></b></button>`; }).join('')}<div class="tr-q"></div><button class="tr-add"></button>`;
    const spots = [...el.querySelectorAll('.tr-spot')], q = el.querySelector('.tr-q'), add = el.querySelector('.tr-add');
    const fill = (i, k) => { const s = spots[i]; s.classList.add('on'); s.disabled = true; s.querySelector('b').innerHTML = kidSvg(kids[i % kids.length], ['shirt', 'pants']); playNote(['C5', 'D5', 'E5', 'F5', 'G5', 'A5', 'B5', 'C6', 'D6', 'E6', 'F6', 'G6'][k % 12], 'marimba', 0.2); };
    await say('koukou', 'xt_tr_go');
    chk();
    const yy = R.members.includes('yy') && !(R.members.length === 1 && easyNow(R));
    if (yy) {
      // 岳岳：每組 g 個，要幾組？
      if (R.members.length > 1 && turnsOn()) await turnTo('yy'); else await callTurn();
      chk();
      const g = pick([3, 4, 6]), ans = N / g;
      const opts = shuffle([...new Set([ans, ans + 1, ans - 1 || ans + 2])]).slice(0, 3);
      q.innerHTML = `<div class="tr-group">${[...Array(g)].map(() => `<i>${kidSvg('yy', ['shirt', 'pants'])}</i>`).join('')}</div><div class="tr-opts">${opts.map((v) => `<button class="tr-opt" data-v="${v}">${numSvg(v, { color: '#3a3550' })}</button>`).join('')}</div>`;
      q.classList.add('show');
      say('koukou', `xt_tr_q${g}`);
      think(true);
      const t0 = Date.now();
      const right = q.querySelector(`[data-v="${ans}"]`);
      setHint(() => right);
      let first = true;
      await tapRound(R, q, {
        right: (b) => b === right,
        onWrong: (b, w) => { b.disabled = true; b.classList.add('wrong'); if (first) { first = false; M.answer(g, ans, false, Date.now() - t0); } say('koukou', 'xt_tr_try'); if (w >= 2) right.classList.add('glowy-2d'); },
        onRight: async (b) => { think(false); b.classList.add('right'); sfx('sparkle'); if (first) M.answer(g, ans, true, Date.now() - t0); },
      });
      think(false);
      chk();
      q.classList.remove('show');
      // 一組一組排排看（一起玩時換愷愷排）
      if (R.members.includes('kk') && turnsOn()) await turnTo('kk');
      add.innerHTML = `<span>+${g}</span>${kidSvg(who(R), ['shirt', 'pants'])}`;
      add.classList.add('show', 'glowy-2d');
      setHint(() => add);
      say('koukou', 'xt_tr_add');
      let k = 0;
      await R.race(new Promise((resolve) => {
        add.addEventListener('pointerdown', async (e) => {
          e.stopPropagation();
          if (add.disabled) return;
          add.disabled = true;
          add.classList.remove('glowy-2d');
          for (let j = 0; j < g; j++) { fill(k, k); k++; await wait(120); }
          el.querySelector('.tr-count')?.remove();
          el.insertAdjacentHTML('beforeend', `<div class="tr-count">${numSvg(k / g, { color: '#3a3550' })}</div>`);
          add.disabled = false;
          if (k >= N) resolve();
        });
      }));
    } else {
      // 愷愷：一個一個點，數到 12
      await callTurn();
      chk();
      say('koukou', 'xt_tr_one');
      let k = 0;
      spots[0].classList.add('glowy-2d');
      setHint(() => spots.find((s) => !s.disabled));
      await R.race(new Promise((resolve) => {
        el.addEventListener('pointerdown', (e) => {
          const s = e.target.closest('.tr-spot');
          if (!s || s.disabled) return;
          e.stopPropagation();
          s.classList.remove('glowy-2d');
          fill(+s.dataset.i, k);
          k++;
          s.querySelector('b').insertAdjacentHTML('beforeend', `<em>${numSvg(k, { color: '#3a3550' })}</em>`);
          if (k >= N) resolve();
        });
      }));
    }
    chk();
    el.classList.add('done');
    sfx('fanfare');
    R.burstAt(el.querySelector('.tr-trunk'), { n: 26, stars: true });
    await say('koukou', 'xt_tr_done');
    chk();
    el.querySelector('.tr-trunk').innerHTML = XT.sapling;
    el.querySelector('.tr-trunk').classList.add('sapling');
    await say('koukou', 'xt_tr_rest');
    await wait(300);
  } finally { think(false); setHint(null); P.close(); }
}
