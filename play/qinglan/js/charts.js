/* 轻量 SVG 图表（无依赖，可离线运行） */
const PALETTE = ['#14b8a6', '#3b82f6', '#06b6d4', '#6366f1', '#0ea5e9', '#22c55e', '#f59e0b', '#8b5cf6', '#64748b', '#f43f5e'];

const Charts = {
  // 折线/柱状组合：series = [{name, data:[], color, type:'line'|'bar', axis:'l'|'r'}]
  combo(labels, series, { h = 240, fmtL = v => v, fmtR = v => v, every = 5 } = {}) {
    const W = 760, H = h, P = { l: 48, r: 44, t: 14, b: 26 };
    const iw = W - P.l - P.r, ih = H - P.t - P.b;
    const maxOf = ax => Math.max(1, ...series.filter(s => (s.axis || 'l') === ax).flatMap(s => s.data)) * 1.12;
    const mL = maxOf('l'), mR = maxOf('r');
    const x = i => P.l + (labels.length === 1 ? iw / 2 : i * iw / (labels.length - 1));
    const bw = Math.max(3, iw / labels.length * 0.55);
    const y = (v, ax) => P.t + ih - v / (ax === 'r' ? mR : mL) * ih;
    let g = '';
    for (let k = 0; k <= 4; k++) {
      const yy = P.t + ih * k / 4;
      g += `<line x1="${P.l}" x2="${W - P.r}" y1="${yy}" y2="${yy}" stroke="currentColor" stroke-opacity=".08"/>`;
      g += `<text x="${P.l - 6}" y="${yy + 4}" text-anchor="end">${fmtL(mL * (1 - k / 4))}</text>`;
      if (series.some(s => s.axis === 'r')) g += `<text x="${W - P.r + 6}" y="${yy + 4}">${fmtR(mR * (1 - k / 4))}</text>`;
    }
    labels.forEach((l, i) => { if (i % every === 0 || i === labels.length - 1) g += `<text x="${x(i)}" y="${H - 6}" text-anchor="middle">${l}</text>`; });
    series.forEach(s => {
      const ax = s.axis || 'l';
      if (s.type === 'bar') {
        s.data.forEach((v, i) => { if (v > 0) g += `<rect x="${x(i) - bw / 2}" y="${y(v, ax)}" width="${bw}" height="${P.t + ih - y(v, ax)}" rx="2" fill="${s.color}" opacity=".85"><title>${labels[i]} ${s.name}: ${s.fmt ? s.fmt(v) : v}</title></rect>`; });
      } else {
        const pts = s.data.map((v, i) => `${x(i)},${y(v, ax)}`).join(' ');
        if (s.area) g += `<polygon points="${P.l},${P.t + ih} ${pts} ${x(s.data.length - 1)},${P.t + ih}" fill="${s.color}" opacity=".12"/>`;
        g += `<polyline points="${pts}" fill="none" stroke="${s.color}" stroke-width="2.2" ${s.dash ? 'stroke-dasharray="5 4"' : ''}/>`;
        s.data.forEach((v, i) => g += `<circle cx="${x(i)}" cy="${y(v, ax)}" r="6" fill="transparent"><title>${labels[i]} ${s.name}: ${s.fmt ? s.fmt(v) : v}</title></circle>`);
      }
    });
    (series.marks || []).forEach(() => { });
    return `<svg viewBox="0 0 ${W} ${H}" width="100%" style="color:var(--text)">${g}</svg>`;
  },

  legend(items) { return `<div class="legend">${items.map(([n, c]) => `<span><i style="background:${c}"></i>${n}</span>`).join('')}</div>`; },

  donut(items, { size = 180, center = '' } = {}) {
    const tot = items.reduce((s, i) => s + i.v, 0); let a = -Math.PI / 2; const R = size / 2, r = R * 0.58; let g = '';
    items.forEach((it, k) => {
      const da = it.v / tot * Math.PI * 2, a2 = a + da, large = da > Math.PI ? 1 : 0;
      const p = (ang, rad) => `${R + rad * Math.cos(ang)},${R + rad * Math.sin(ang)}`;
      g += `<path d="M${p(a, R)} A${R},${R} 0 ${large} 1 ${p(a2, R)} L${p(a2, r)} A${r},${r} 0 ${large} 0 ${p(a, r)}Z" fill="${it.c || PALETTE[k % PALETTE.length]}"><title>${it.n}: ${(it.v / tot * 100).toFixed(1)}%</title></path>`;
      a = a2;
    });
    g += `<text x="${R}" y="${R + 5}" text-anchor="middle" style="font-size:15px;font-weight:700;fill:var(--text)">${center}</text>`;
    return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">${g}</svg>`;
  },

  hbars(items, { fmt = v => v, color = '#14b8a6' } = {}) {
    const m = Math.max(...items.map(i => i.v));
    return items.map((it, k) => `<div style="margin-bottom:10px"><div class="row between" style="font-size:12px;margin-bottom:4px"><span>${it.n}</span><b>${fmt(it.v)}</b></div><div class="progress"><i style="width:${it.v / m * 100}%;background:${it.c || color}"></i></div></div>`).join('');
  },

  funnel(steps, color) {
    const m = steps[0][1];
    return steps.map(([n, v], i) => {
      const conv = i ? (v / steps[i - 1][1] * 100).toFixed(0) + '%' : '';
      return `<div style="display:flex;align-items:center;gap:10px;margin-bottom:7px"><span style="width:84px;font-size:12px" class="muted">${n}</span>
      <div style="flex:1;background:var(--panel2);border-radius:6px;height:22px;position:relative"><div style="width:${Math.max(4, v / m * 100)}%;height:100%;border-radius:6px;background:${color};opacity:.85"></div>
      <span style="position:absolute;left:8px;top:3px;font-size:12px;color:#fff;font-weight:600">${v}</span></div><span style="width:42px;font-size:12px;text-align:right" class="muted">${conv}</span></div>`;
    }).join('');
  },

  gauge(v, { label = '健康', color = '#f59e0b' } = {}) {
    const R = 62, C = 2 * Math.PI * R;
    return `<svg viewBox="0 0 160 160" width="160"><circle cx="80" cy="80" r="${R}" fill="none" stroke="var(--line)" stroke-width="12"/>
    <circle cx="80" cy="80" r="${R}" fill="none" stroke="${color}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C * v / 100} ${C}" transform="rotate(-90 80 80)"/>
    <text x="80" y="84" text-anchor="middle" style="font-size:34px;font-weight:800;fill:${color}">${v}</text><text x="80" y="106" text-anchor="middle">${label}</text></svg>`;
  },

  spark(data, color = '#3b82f6') {
    const W = 300, H = 50, m = Math.max(...data) * 1.1 || 1;
    const pts = data.map((v, i) => `${i * W / (data.length - 1)},${H - v / m * H}`).join(' ');
    return `<svg viewBox="0 0 ${W} ${H}" width="100%" height="50"><polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2"/></svg>`;
  },
};
