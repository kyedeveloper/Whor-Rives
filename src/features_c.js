/* ---------- gabung extra-tools + tool baru v5 ---------- */
(window.WR_EXTRA || []).forEach(t => { if (!TOOLS.some(x => x.id === t.id)) TOOLS.push(t); });


/* swatch berbayar level */
function paintSwatches5() {
  const sw = $('#swatches');
  if (!sw) return;
  const lv = typeof lvlInfo === 'function' ? lvlInfo(P.xp || 0).l : 1;
  sw.innerHTML = ACCENTS.map(c => {
    const need = LVLOCK[c] || 1;
    const lock = lv < need;
    return '<button type="button" class="swatch' + (c.toLowerCase() === S.accent.toLowerCase() ? ' on' : '') + (lock ? ' lock' : '') + '" data-acc="' + c + '" ' + (lock ? 'disabled' : '') + ' style="background:' + c + '" aria-label="Aksen ' + c + '">' + (lock ? '<span>Lv ' + need + '</span>' : '') + '</button>';
  }).join('');
}
const _ssu5b = syncSettingUI;
syncSettingUI = function () { _ssu5b(); paintSwatches5(); };
