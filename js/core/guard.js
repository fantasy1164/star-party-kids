// 防卡死（12/05）：一個錯誤不能讓整個畫面卡住。
// 1. 記錄：沒預期到的錯誤記在這台裝置（最近 30 筆），家長頁「進階」看得到，回報問題用。
// 2. 保險：畫面上出現「空白的面板＋變暗的背景」超過 3 秒（程式出錯、面板沒畫出來），自動拿掉，小孩可以繼續玩。
// 起因：12/05 發現坐專屬車、騎腳踏車時，程式錯誤留下一個空白面板蓋住整個畫面，什麼都不能點。
const KEY = 'spk-errlog';
let screen = () => '';

export function errors() {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; }
}
export function clearErrors() { try { localStorage.removeItem(KEY); } catch {} }

// 正常的「離開畫面」不算錯誤（切畫面時進行中的關卡會用 'left' 中斷）
const benign = (m) => !m || /^left$|^aborted$|AbortError|NotAllowedError|play\(\) request was interrupted|The play\(\) request|ResizeObserver/.test(m);

export function logError(e, where = '') {
  const m = String(e?.message || e?.reason?.message || e || '');
  if (benign(m)) return;
  const at = String(e?.stack || '').split('\n').find((l) => /\.js/.test(l))?.trim().replace(/^at\s+/, '').replace(/https?:\/\/[^/]+\//, '').slice(0, 120) || '';
  const log = errors();
  log.unshift({ t: new Date().toISOString(), s: screen(), w: where, m: m.slice(0, 200), at });
  try { localStorage.setItem(KEY, JSON.stringify(log.slice(0, 30))); } catch {}
}

// 面板是空的（沒有任何東西）就是沒畫出來
const isEmpty = (p) => !p.children.length && !p.textContent.trim();

export function installGuard(stageEl, getScreen) {
  screen = getScreen;
  window.addEventListener('error', (e) => logError(e.error || e.message, 'window'));
  window.addEventListener('unhandledrejection', (e) => logError(e.reason, 'promise'));
  // 每 1.5 秒看一次：同一個空白面板連續兩次（3 秒）→ 拿掉它、它的暗背景、它的角色頭像
  setInterval(() => {
    for (const p of stageEl().querySelectorAll('.panel')) {
      if (!isEmpty(p)) { delete p.dataset.emptySeen; continue; }
      if (!p.dataset.emptySeen) { p.dataset.emptySeen = '1'; continue; }
      const prev = p.previousElementSibling, next = p.nextElementSibling;
      if (prev?.classList.contains('scrim')) prev.remove();
      if (next?.classList.contains('panel-host')) next.remove();
      logError(new Error(`空白面板卡住，已自動拿掉（${p.className}）`), 'guard');
      p.remove();
    }
  }, 1500);
}
