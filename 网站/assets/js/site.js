/* 站点交互：移动导航 + 图片灯箱 */
(function(){
  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.nav-toggle');
  if(toggle && nav){
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
  }

  const items = Array.from(document.querySelectorAll('.gallery-item'));
  if(!items.length) return;

  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.innerHTML = '<button class="lb-close" aria-label="关闭">×</button><button class="lb-prev" aria-label="上一张">‹</button><img alt=""><div class="lb-cap"></div><button class="lb-next" aria-label="下一张">›</button>';
  document.body.appendChild(lb);
  const img = lb.querySelector('img');
  const cap = lb.querySelector('.lb-cap');
  let idx = 0;

  function show(i){
    if(i < 0) i = items.length - 1;
    if(i >= items.length) i = 0;
    idx = i;
    const el = items[idx];
    const full = el.getAttribute('data-full') || el.querySelector('img').src;
    img.src = full;
    cap.textContent = el.getAttribute('data-caption') || '';
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function close(){
    lb.classList.remove('open');
    document.body.style.overflow = '';
  }
  items.forEach((el, i) => {
    el.addEventListener('click', () => show(i));
  });
  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', e => {e.stopPropagation(); show(idx-1);});
  lb.querySelector('.lb-next').addEventListener('click', e => {e.stopPropagation(); show(idx+1);});
  lb.addEventListener('click', e => { if(e.target === lb) close(); });
  document.addEventListener('keydown', e => {
    if(!lb.classList.contains('open')) return;
    if(e.key === 'Escape') close();
    if(e.key === 'ArrowLeft') show(idx-1);
    if(e.key === 'ArrowRight') show(idx+1);
  });
})();
