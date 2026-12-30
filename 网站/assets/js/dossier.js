/* 研究档案：按 data-model 渲染 */
(function(){
  const data = window.RESEARCH_DATA || {};
  const esc = s => String(s==null?'':s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  document.querySelectorAll('.research-dossier').forEach(el=>{
    const id = el.getAttribute('data-model');
    const d = data[id];
    if(!d) return;
    const rows = [
      ['尺寸', d.dims], ['弹药', d.ammo], ['动力包', d.powerpack], ['悬挂', d.susp],
      ['防护', d.protection], ['产量', d.production], ['用户', d.operators],
      ['变型', (d.variants||[]).join(' / ')], ['作战记录', d.combat],
      ['未知项', (d.unknowns||[]).join('；')]
    ].filter(x=>x[1]);
    const tr = rows.map(([k,v])=>`<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('');
    const src = (d.sources||[]).map(([l,u])=>`<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(l)}</a></li>`).join('');
    el.innerHTML = `<h2>研究档案</h2><p style="font-size:12px;color:var(--muted);margin:0 0 10px">置信度 <span class="tag">${esc(d.confidence)}</span> · 数据口径见 <a href="../../methodology.html">研究方法</a>。未公开的字段不填空值。</p><table class="spec-table"><tbody>${tr}</tbody></table><h3>来源</h3><ul>${src}</ul>`;
  });
})();
