(() => {
  'use strict';
  const data = window.PORTFOLIO;
  if (!data) return;
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pad = n => String(n).padStart(2, '0');
  const root = document.documentElement;
  const css = name => getComputedStyle(root).getPropertyValue(name).trim();

  // ---------- about / education ----------
  $('#about-hello').innerHTML = data.about.hello;
  $('#about-role').textContent = data.about.role;
  $('#about-text').innerHTML = data.about.paragraphs.map(p => `<p>${esc(p)}</p>`).join('');
  // HELLO! letters: drop in one by one when visible, then float; a letter jumps when the cursor touches it
  const hello = $('.hello');
  hello.innerHTML = [...'HELLO!'].map((ch, i) => `<span aria-hidden="true" style="--i:${i}">${ch}</span>`).join('');
  new IntersectionObserver(([en], ob) => { if (en.isIntersecting) { hello.classList.add('play'); ob.disconnect(); } }, {threshold: .4}).observe(hello);
  hello.addEventListener('pointerover', e => { const s = e.target.closest('span'); if (!s || reduce) return; s.classList.remove('jump'); void s.offsetWidth; s.classList.add('jump'); });
  $('#edu-list').innerHTML = data.education.map(e => `<div class="edu-row reveal"><p class="edu-years">${esc(e.years)}</p><div><h3>${esc(e.school)}</h3>${e.tag ? `<span class="chip light">${esc(e.tag)}</span>` : ''}<p>${esc(e.text)}</p></div></div>`).join('');

  // ---------- project index ----------
  let n = 0;
  const projects = data.projects.map(p => ({...p, no: pad(++n)}));
  $('#project-index').insertAdjacentHTML('beforeend', data.groups.map(g => `<div class="index-group"><h3>${esc(g.name)}</h3>${projects.filter(p => p.group === g.id).map(p => `<a class="index-item" href="#p-${esc(p.id)}"><b>${p.no}</b><span>${esc(p.title)}</span><em>${esc(p.year)}</em></a>`).join('')}</div>`).join(''));

  // ---------- projects: sticky text left, long visual column right ----------
  const img = (im, alt) => {
    const o = typeof im === 'string' ? {src: im} : im;
    return `<figure class="shot"><button type="button" data-zoom="${esc(o.src)}" aria-label="放大查看${esc(o.label || alt)}"><img src="${esc(o.src)}" alt="${esc(o.label || alt)}" loading="lazy"></button></figure>`;
  };
  const info = note => `<span class="info" tabindex="0" aria-label="${esc(note)}">i<span role="tooltip">${esc(note)}</span></span>`;
  $('#project-list').innerHTML = projects.map(p => `
    <section class="project" id="p-${esc(p.id)}" aria-labelledby="t-${esc(p.id)}">
      <div class="p-info">
        <div class="p-tags">${p.tags.map((t, i) => `<span class="chip${i ? ' accent' : ''}">${esc(t)}</span>`).join('')}</div>
        <h2 id="t-${esc(p.id)}" style="--n:${[...p.title].length}">${esc(p.title)}</h2>
        ${p.intro ? `<p class="p-intro">${esc(p.intro)}</p>` : ''}
        <h3 class="wf-title">工作流 <i>Workflow</i></h3>
        <ol class="wf-steps" aria-label="${esc(p.title)}工作流">${p.workflow.map((s, i) => `<li><button type="button" aria-current="${i === 0}" data-step="${i}"><span class="dot" aria-hidden="true"></span><em>${pad(i + 1)}</em>${esc(s.name)}</button></li>`).join('')}</ol>
        <div class="wf-card" aria-live="polite"><p>${esc(p.workflow[0].text)}</p></div>
        ${p.links?.length ? `<div class="p-links">${p.links.map(l => `<a href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join('')}</div>` : ''}
      </div>
      <div class="p-media">${p.workflow.map((s, i) => `<div class="wf-group" data-step="${i}"><p class="wf-group-head"><em>${pad(i + 1)}</em>${esc(s.name)}${s.note ? info(s.note) : ''}</p>${s.images.map(im => img(im, s.name)).join('')}</div>`).join('')}</div>
    </section>`).join('');

  const setStep = (sec, i) => {
    const p = projects.find(v => 'p-' + v.id === sec.id);
    if (sec.dataset.step === String(i)) return;
    sec.dataset.step = i;
    sec.querySelectorAll('.wf-steps button').forEach(b => b.setAttribute('aria-current', String(b.dataset.step === String(i))));
    const card = sec.querySelector('.wf-card');
    card.innerHTML = `<p>${esc(p.workflow[i].text)}</p>`;
    if (!reduce) { card.classList.remove('swap'); void card.offsetWidth; card.classList.add('swap'); }
  };
  $$('.project').forEach(sec => { sec.dataset.step = '0'; });
  // each project's image column scrolls on its own; the group nearest the top of that box drives the left text
  const spyBox = box => {
    const line = box.getBoundingClientRect().top + box.clientHeight * .3;
    let cur = 0;
    box.querySelectorAll('.wf-group').forEach(g => { if (g.getBoundingClientRect().top < line) cur = Number(g.dataset.step); });
    if (box.scrollTop + box.clientHeight >= box.scrollHeight - 4) cur = box.querySelectorAll('.wf-group').length - 1;
    setStep(box.closest('.project'), cur);
  };
  $$('.p-media').forEach(box => box.addEventListener('scroll', () => spyBox(box), {passive: true}));
  const spy = () => {};

  document.addEventListener('click', e => {
    const tab = e.target.closest('.wf-steps button');
    if (tab) {
      const sec = tab.closest('.project');
      const g = sec.querySelector(`.wf-group[data-step="${tab.dataset.step}"]`);
      setStep(sec, Number(tab.dataset.step));
      const box = sec.querySelector('.p-media');
      if (box.scrollHeight > box.clientHeight + 4) box.scrollTo({top: g.offsetTop - 4, behavior: reduce ? 'auto' : 'smooth'});
      else g.scrollIntoView({behavior: reduce ? 'auto' : 'smooth', block: 'nearest'});
      return;
    }
    const zoom = e.target.closest('[data-zoom]');
    if (zoom) { const lb = $('#lightbox'); lb.querySelector('img').src = zoom.dataset.zoom; lb.hidden = false; lb.querySelector('button').focus(); return; }
    if (e.target.closest('#lightbox')) $('#lightbox').hidden = true;
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') $('#lightbox').hidden = true; });

  // ---------- skills / contact ----------
  $('#skills').innerHTML = data.skills.map(s => `<div class="skill reveal"><h3>${esc(s.title)}</h3><p>${s.items.map(esc).join('<i>/</i>')}</p></div>`).join('');
  $('#awards').innerHTML = data.awards.map(a => `<li>${esc(a)}</li>`).join('');
  $('#mail-link').href = 'mailto:' + data.email;
  const copy = $('#copy-email');
  copy.textContent = data.email + ' ⧉';
  copy.setAttribute('aria-label', '复制邮箱 ' + data.email);
  let tt;
  const toast = msg => { const t = $('.toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 1800); };
  copy.addEventListener('click', async () => { try { await navigator.clipboard.writeText(data.email); toast('邮箱已复制'); } catch { toast(data.email); } });

  // ---------- reveal ----------
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), {threshold: .08});
  $$('.reveal').forEach(el => io.observe(el));

  // ---------- header ----------
  const header = $('.site-header');
  const links = $$('.site-header nav a');
  const targets = ['#about', '#education', '#projects', '#contact'].map(s => $(s));
  const onScroll = () => {
    header.classList.toggle('scrolled', scrollY > 40);
    let cur = -1;
    targets.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .45) cur = i; });
    if (cur === 2 && $('.skills').getBoundingClientRect().top < innerHeight * .45) cur = -1;
    links.forEach((a, i) => a.classList.toggle('active', i === cur));
    spy();
  };
  addEventListener('scroll', onScroll, {passive: true});

  // ---------- pointer (shared by all particle layers) ----------
  const mouse = {x: -9999, y: -9999, active: false};
  addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.active = true; }, {passive: true});
  document.addEventListener('pointerleave', () => { mouse.active = false; });
  const fit = (cv, ctx) => { const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); cv.width = r.width * d; cv.height = r.height * d; ctx.setTransform(d, 0, 0, d, 0, 0); return r; };
  let palette = [];
  const readPalette = () => { palette = [1, 2, 3, 4, 5].map(i => css('--p' + i)); };

  // ---------- floating background particles ----------
  const bg = $('#bg'), bctx = bg.getContext('2d');
  let dots = [], BW = 0, BH = 0;
  const seedDots = () => {
    const r = fit(bg, bctx); BW = r.width; BH = r.height;
    const count = Math.round(Math.min(150, BW * BH / 11000));
    dots = Array.from({length: count}, () => ({x: Math.random() * BW, y: Math.random() * BH, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25 - .05, r: Math.random() < .15 ? 2 : 1.1, c: (()=>{const r=Math.random();return r<.36?0:r<.62?1:r<.8?2:r<.93?3:4})(), a: .25 + Math.random() * .55}));
  };
  const drawBg = () => {
    bctx.clearRect(0, 0, BW, BH);
    const R = 140, line = css('--line-rgb');
    for (const d of dots) {
      const dx = d.x - mouse.x, dy = d.y - mouse.y, dist = Math.hypot(dx, dy);
      if (mouse.active && dist < R && dist > 0) { const f = (1 - dist / R) * .6; d.vx += dx / dist * f; d.vy += dy / dist * f; }
      d.vx *= .96; d.vy *= .96;
      d.vx += (Math.random() - .5) * .02; d.vy += (Math.random() - .5) * .02 - .002;
      d.x += d.vx; d.y += d.vy;
      if (d.x < -10) d.x = BW + 10; if (d.x > BW + 10) d.x = -10;
      if (d.y < -10) d.y = BH + 10; if (d.y > BH + 10) d.y = -10;
      if (mouse.active && dist < R * 1.25) {
        bctx.strokeStyle = `rgba(${line},${(.32 * (1 - dist / (R * 1.25))).toFixed(3)})`;
        bctx.lineWidth = .6; bctx.beginPath(); bctx.moveTo(d.x, d.y); bctx.lineTo(mouse.x, mouse.y); bctx.stroke();
      }
      bctx.globalAlpha = d.a; bctx.fillStyle = palette[d.c];
      bctx.beginPath(); bctx.arc(d.x, d.y, d.r, 0, 6.283); bctx.fill();
    }
    bctx.globalAlpha = 1;
  };

  // ---------- particle text (hero: repel + swirl; ending: orbit around cursor) ----------
  const FONT = '"Arial Black", "Segoe UI Black", "Helvetica Neue", Arial, sans-serif';
  function textField(cv, text, mode) {
    const ctx = cv.getContext('2d');
    const f = {cv, ctx, parts: [], W: 0, H: 0, left: 0, top: 0, visible: false, mode};
    f.build = () => {
      const r = fit(cv, ctx); f.W = Math.round(r.width); f.H = Math.round(r.height);
      if (!f.W || !f.H) return;
      // measure on a canvas twice as wide so nothing is clipped, then scale the word to fit with a margin
      const probe = document.createElement('canvas'); probe.width = f.W * 2; probe.height = f.H * 2;
      const q = probe.getContext('2d');
      let size = Math.min(f.H * .8, f.W * .25);
      q.font = `900 ${size}px ${FONT}`; q.fillStyle = '#fff'; q.textAlign = 'center'; q.textBaseline = 'middle';
      q.fillText(text, f.W, f.H);
      const pd = q.getImageData(0, 0, f.W * 2, f.H * 2).data;
      let minX = f.W * 2, maxX = -1, minY = f.H * 2, maxY = -1;
      for (let y = 0; y < f.H * 2; y += 2) for (let x = 0; x < f.W * 2; x += 2) if (pd[(y * f.W * 2 + x) * 4 + 3] > 128) { if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y; }
      const k = maxX > minX ? Math.min(f.W * (mode === 'orbit' ? .8 : .88) / (maxX - minX), f.H * .86 / (maxY - minY)) : 1;
      size *= k;
      const dx = (f.W - (minX + maxX) / 2) * k, dy = (f.H - (minY + maxY) / 2) * k;
      const off = document.createElement('canvas'); off.width = f.W; off.height = f.H;
      const o = off.getContext('2d');
      o.font = `900 ${size}px ${FONT}`; o.fillStyle = '#fff'; o.textAlign = 'center'; o.textBaseline = 'middle';
      o.fillText(text, f.W / 2 + dx, f.H / 2 + dy);
      const px = o.getImageData(0, 0, f.W, f.H).data;
      const gap = Math.max(3, Math.round(size / 36));
      f.parts = [];
      for (let y = 0; y < f.H; y += gap) for (let x = 0; x < f.W; x += gap) if (px[(y * f.W + x) * 4 + 3] > 128) {
        f.parts.push({ox: x, oy: y, x: reduce ? x : Math.random() * f.W, y: reduce ? y : f.H / 2 + (Math.random() - .5) * f.H * 2, vx: 0, vy: 0, c: (()=>{const r=Math.random();return r<.36?0:r<.62?1:r<.8?2:r<.93?3:4})(), s: gap * (Math.random() < .25 ? .66 : .52), ph: Math.random() * 6.283});
      }
    };
    f.draw = t => {
      const {ctx, W, H} = f;
      const r = cv.getBoundingClientRect(); const mx = mouse.x - r.left, my = mouse.y - r.top;
      ctx.clearRect(0, 0, W, H);
      const R = Math.max(70, W * (mode === 'orbit' ? .09 : .065));
      for (const p of f.parts) {
        const dx = p.x - mx, dy = p.y - my, d = Math.hypot(dx, dy) || 1;
        if (mouse.active && d < R) {
          const k = 1 - d / R;
          if (mode === 'orbit') {
            // pulled into a spinning ring around the cursor
            const ring = R * .45, pull = (d - ring) / R;
            p.vx += (-dx / d) * pull * 3.2 * k + (-dy / d) * k * 3.4;
            p.vy += (-dy / d) * pull * 3.2 * k + (dx / d) * k * 3.4;
          } else {
            p.vx += (dx / d) * k * 5 + (-dy / d) * k * 4;
            p.vy += (dy / d) * k * 5 + (dx / d) * k * 4;
          }
        }
        const bob = mode === 'orbit' ? Math.sin(t / 900 + p.ph + p.ox / 60) * 2.2 : 0;
        p.vx = (p.vx + (p.ox - p.x) * .045) * .85;
        p.vy = (p.vy + (p.oy + bob - p.y) * .045) * .85;
        p.x += p.vx; p.y += p.vy;
        ctx.fillStyle = palette[p.c];
        ctx.fillRect(p.x, p.y, p.s, p.s);
      }
    };
    f.still = () => { f.ctx.clearRect(0, 0, f.W, f.H); for (const p of f.parts) { f.ctx.fillStyle = palette[p.c]; f.ctx.fillRect(p.ox, p.oy, p.s, p.s); } };
    new IntersectionObserver(([en]) => { f.visible = en.isIntersecting; if (reduce && f.visible) f.still(); }).observe(cv);
    let lastW = 0, ro;
    new ResizeObserver(([en]) => { const w = Math.round(en.contentRect.width); if (lastW && Math.abs(w - lastW) > 1) { clearTimeout(ro); ro = setTimeout(() => { f.build(); if (reduce) f.still(); }, 120); } lastW = w; }).observe(cv);
    return f;
  }
  const fields = [textField($('#name-canvas'), 'JOY WANG', 'repel'), textField($('#end-canvas'), 'THANK YOU', 'orbit')];

  let raf = 0;
  const loop = t => {
    if (!document.hidden) { drawBg(); fields.forEach(f => f.visible && f.draw(t)); }
    raf = requestAnimationFrame(loop);
  };
  const buildAll = () => { readPalette(); seedDots(); fields.forEach(f => f.build()); if (reduce) { drawBg(); fields.forEach(f => f.still()); } };
  buildAll();
  if (!reduce) raf = requestAnimationFrame(loop);
  let rt;
  addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(buildAll, 200); });

  // ---------- theme ----------
  const toggle = $('#theme-toggle');
  const syncToggle = () => {
    const light = root.dataset.theme === 'light';
    toggle.setAttribute('aria-label', light ? '切换夜间模式' : '切换日间模式');
    $('meta[name=theme-color]').content = light ? '#f6f7f2' : '#050506';
  };
  syncToggle();
  toggle.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('jy-theme', root.dataset.theme); } catch {}
    syncToggle(); readPalette();
    if (reduce) { drawBg(); fields.forEach(f => f.still()); }
  });
  onScroll();
})();
