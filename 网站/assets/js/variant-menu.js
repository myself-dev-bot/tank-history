/* 子型号下拉目录：按 data-variant-menu 渲染 select */
(function(){
  const data = window.VARIANT_MENUS || {};
  const esc = s => String(s==null?'':s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  document.querySelectorAll('[data-variant-menu]').forEach(box=>{
    const key = box.getAttribute('data-variant-menu');
    const menus = data[key];
    if(!menus || !menus.length) return;
    box.innerHTML = menus.map(m=>`
      <div class="variant-menu">
        <label>${esc(m.label)}</label>
        <select aria-label="${esc(m.label)} 子型号">
          <option value="">选择子型号…</option>
          ${m.options.map(([t,h])=>`<option value="${esc(h)}">${esc(t)}</option>`).join('')}
        </select>
      </div>`).join('');
    box.querySelectorAll('select').forEach(sel=>{
      sel.addEventListener('change', ()=>{ if(sel.value) location.href = sel.value; });
    });
  });
})();
