/* 首页：代表车型轮播 + 卡片图随机轮播 */
(function(){
  const data = (window.FEATURED || []).slice();
  const esc = s => String(s==null?'':s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const shuffle = arr => { for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]];} return arr; };

  const box = document.getElementById('heroCarousel');
  if(box && data.length){
    const items = shuffle(data.slice());
    box.innerHTML = items.map((x,i)=>`
      <div class="hero-slide ${i===0?'active':''}">
        <img src="${esc(x.images[0])}" alt="${esc(x.name)}" loading="${i===0?'eager':'lazy'}">
        <div class="cap"><div class="k">${esc(x.country)} · ${esc(x.tag)}</div><h3>${esc(x.name)}</h3><p>${esc(x.desc)}</p><a href="${esc(x.link)}">查看型号 →</a></div>
      </div>`).join('') + `<button class="hero-arrow prev" aria-label="上一张">‹</button><button class="hero-arrow next" aria-label="下一张">›</button><div class="hero-dots">${items.map((_,i)=>`<button data-i="${i}" class="${i===0?'active':''}" aria-label="第 ${i+1} 张"></button>`).join('')}</div>`;
    const slides = [...box.querySelectorAll('.hero-slide')];
    const dots = [...box.querySelectorAll('.hero-dots button')];
    let idx = 0, timer = null;
    const show = n => {
      idx = (n + slides.length) % slides.length;
      slides.forEach((s,i)=>s.classList.toggle('active', i===idx));
      dots.forEach((d,i)=>d.classList.toggle('active', i===idx));
    };
    const start = () => { stop(); timer = setInterval(()=>show(idx+1), 5000); };
    const stop = () => { if(timer) clearInterval(timer); };
    box.querySelector('.prev').addEventListener('click', e=>{e.stopPropagation(); show(idx-1); start();});
    box.querySelector('.next').addEventListener('click', e=>{e.stopPropagation(); show(idx+1); start();});
    dots.forEach(d=>d.addEventListener('click', e=>{e.stopPropagation(); show(+d.dataset.i); start();}));
    box.addEventListener('mouseenter', stop); box.addEventListener('mouseleave', start);
    start();
  }

  const grid = document.getElementById('featuredGrid');
  if(grid && data.length){
    const items = shuffle(data.slice());
    grid.innerHTML = items.map(x=>`
      <a class="featured-card" href="${esc(x.link)}">
        <div class="thumb"><img src="${esc(x.images[0])}" alt="${esc(x.name)}" data-images='${esc(JSON.stringify(x.images))}' loading="lazy"><span class="badge">${esc(x.tag)}</span></div>
        <div class="body"><div class="meta">${esc(x.country)}</div><h3>${esc(x.name)}</h3><p>${esc(x.desc)}</p><div class="go">进入型号页 →</div></div>
      </a>`).join('');
    const imgs = [...grid.querySelectorAll('img[data-images]')].filter(i=>JSON.parse(i.dataset.images).length>1);
    if(imgs.length){
      setInterval(()=>{
        imgs.forEach(img=>{
          const arr = JSON.parse(img.dataset.images);
          const next = arr[Math.floor(Math.random()*arr.length)];
          if(next === img.getAttribute('src')) return;
          img.style.opacity = '0';
          setTimeout(()=>{ img.src = next; img.style.opacity = '1'; }, 280);
        });
      }, 6000);
    }
  }
})();
