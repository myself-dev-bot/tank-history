/* 对比看板：读取 window.TANK_DATA */
(function(){
  const ALL = (window.TANK_DATA || []).map(x => ({...x, isCN: String(x.country).includes("中国")}));
  const state = {q:"", country:"all", gen:"all", sort:"name", dir:1, sel:new Set()};
  const $ = id => document.getElementById(id);
  const fmt = v => (v===null||v===undefined||v==="") ? '<span class="dim">—</span>' : v;
  const genNum = g => parseInt(String(g||"0").replace("+","")) || 0;

  function filtered(){
    return ALL.filter(x=>{
      if(state.country==="cn" && !x.isCN) return false;
      if(state.country==="other" && x.isCN) return false;
      if(state.gen!=="all" && genNum(x.generation)!==parseInt(state.gen)) return false;
      if(state.q){
        const s = (x.name+" "+x.en+" "+x.country+" "+x.note).toLowerCase();
        if(!s.includes(state.q.toLowerCase())) return false;
      }
      return true;
    }).sort((a,b)=>{
      let va=a[state.sort], vb=b[state.sort];
      if(va===null||va===undefined) va="";
      if(vb===null||vb===undefined) vb="";
      if(typeof va==="number" && typeof vb==="number") return (va-vb)*state.dir;
      return String(va).localeCompare(String(vb),"zh")*state.dir;
    });
  }

  function row(x){
    const sel = state.sel.has(x.id) ? " sel" : "";
    const low = x.confidence==="low" ? ' <span class="tag red">low</span>' : '';
    const name = x.url && x.url !== "#" ? `<a href="${x.url}" onclick="event.stopPropagation()">${x.name}</a>` : x.name;
    return `<tr class="row${sel}" data-id="${x.id}">
      <td>${name} <span class="tag">${x.isCN?"中":"外"}</span>${low}</td>
      <td>${x.country}</td>
      <td>${x.generation}</td>
      <td class="num">${fmt(x.weight)}</td>
      <td class="num">${fmt(x.crew)}</td>
      <td class="num">${fmt(x.gun)}</td>
      <td>${x.autoloader?"有":"无"}</td>
      <td class="num">${fmt(x.hp)}</td>
      <td class="num">${fmt(x.pwr)}</td>
      <td class="num">${fmt(x.speed)}</td>
      <td>${x.aps||"—"}</td>
      <td>${x.digital||"—"}</td>
    </tr>`;
  }

  function render(){
    const rows = filtered();
    $("tbody").innerHTML = rows.map(row).join("");
    $("shown").textContent = rows.length;
    $("total").textContent = ALL.length;
    $("selcount").textContent = state.sel.size;
    document.querySelectorAll("#tbody tr").forEach(tr=>{
      tr.addEventListener("click", ()=>{
        const id = tr.dataset.id;
        if(state.sel.has(id)) state.sel.delete(id);
        else { if(state.sel.size>=4) return; state.sel.add(id); }
        render();
      });
    });
    bars();
  }

  function bars(){
    const sel = [...state.sel].map(id=>ALL.find(x=>x.id===id)).filter(Boolean);
    if(!sel.length){
      $("bars").innerHTML = '<div class="metric"><div class="t">提示</div><div class="lbl"><span>选择 2–4 辆</span><b>—</b></div><div class="bar"><i style="width:0"></i></div></div>';
      $("notes").innerHTML = "";
      return;
    }
    const metrics = [
      {k:"weight", t:"战斗全重", u:" t"},
      {k:"hp", t:"发动机功率", u:" hp"},
      {k:"pwr", t:"单位功率", u:" hp/t"},
      {k:"speed", t:"公路速度", u:" km/h"},
      {k:"gun", t:"主炮口径", u:" mm"}
    ];
    $("bars").innerHTML = metrics.map(m=>{
      const max = Math.max(...ALL.map(x=>x[m.k]||0));
      return `<div class="metric"><div class="t">${m.t}</div>` + sel.map(x=>{
        const v=x[m.k], w=(v==null?0:Math.min(100,Math.round(v/max*100)));
        return `<div class="row"><div class="lbl"><span>${x.name}</span><b>${v==null?"—":v+m.u}</b></div><div class="bar"><i class="${x.isCN?"":"other"}" style="width:${w}%"></i></div></div>`;
      }).join("") + `</div>`;
    }).join("");
    $("notes").innerHTML = "<b>结构备注：</b><ul>" + sel.map(x=>`<li><b>${x.name}</b>：${x.note||""} <span class="tag">${x.confidence||""}</span></li>`).join("") + "</ul>";
  }

  document.querySelectorAll(".compare-table th").forEach(th=>{
    th.addEventListener("click", ()=>{
      const k = th.dataset.k;
      if(state.sort===k) state.dir *= -1;
      else { state.sort=k; state.dir=1; }
      render();
    });
  });
  $("q").addEventListener("input", e=>{state.q=e.target.value; render();});
  $("country").addEventListener("change", e=>{state.country=e.target.value; render();});
  $("gen").addEventListener("change", e=>{state.gen=e.target.value; render();});
  $("clear").addEventListener("click", ()=>{state.sel.clear(); render();});
  render();
})();
