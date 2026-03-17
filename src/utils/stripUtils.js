export const LAYOUTS = [
  { id: 'classic',    name: 'Classic',     bg: '#fff',     border: '#1e2d4a', accent: '#1e2d4a' },
  { id: 'checker',    name: 'Checker',     bg: '#f5f0c8',  border: '#111',    accent: '#111' },
  { id: 'retropink',  name: 'Retro Pink',  bg: '#ffd6e0',  border: '#ff6b9d', accent: '#ff6b9d' },
  { id: 'darkglam',   name: 'Dark Glam',   bg: '#111',     border: '#f5c800', accent: '#f5c800' },
  { id: 'gingham',    name: 'Gingham',     bg: '#4a6080',  border: '#1e2d4a', accent: '#fff' },
  { id: 'pastel',     name: 'Pastel Blue', bg: '#e8f4ff',  border: '#6090c0', accent: '#6090c0' },
  { id: 'cow',        name: 'Cow Print',   bg: '#fff',     border: '#222',    accent: '#222' },
  { id: 'y2kgold',    name: 'Y2K Gold',    bg: '#fffbe8',  border: '#c8940a', accent: '#c8940a' },
  { id: 'groovy',     name: 'Groovy',      bg: '#ff9a3c',  border: '#7c3aed', accent: '#f5c800' },
  { id: 'film',       name: 'Film',        bg: '#1a1a1a',  border: '#888',    accent: '#ccc' },
  { id: 'navy',       name: 'Navy',        bg: '#1e2d4a',  border: '#5b8fd4', accent: '#a0c4ff' },
  { id: 'minimal',    name: 'Minimal',     bg: '#fafafa',  border: '#bbb',    accent: '#888' },
];

export const FILTERS = [
  { id: 'none',    name: 'None',   css: '',                                           preview: '#f0ede6' },
  { id: 'bw',      name: 'B&W',    css: 'grayscale(1)',                               preview: 'linear-gradient(#888,#333)' },
  { id: 'sepia',   name: 'Sepia',  css: 'sepia(0.9)',                                 preview: 'linear-gradient(#c8a868,#7a5030)' },
  { id: 'vivid',   name: 'Vivid',  css: 'contrast(1.4) saturate(1.3)',               preview: 'linear-gradient(#ff4040,#4040ff)' },
  { id: 'soft',    name: 'Soft',   css: 'brightness(1.15) contrast(0.9) saturate(0.8)', preview: 'linear-gradient(#f8e8d0,#e0d0c0)' },
  { id: 'cool',    name: 'Cool',   css: 'hue-rotate(30deg) saturate(1.4)',           preview: 'linear-gradient(#40c880,#2080d0)' },
  { id: 'warm',    name: 'Warm',   css: 'hue-rotate(-20deg) saturate(1.5) contrast(1.1)', preview: 'linear-gradient(#ff8040,#d040a0)' },
  { id: 'neon',    name: 'Neon',   css: 'invert(0.85) hue-rotate(180deg)',           preview: 'linear-gradient(#00ffaa,#ff0088)' },
  { id: 'gritty',  name: 'Gritty', css: 'contrast(1.6) brightness(0.9)',             preview: 'linear-gradient(#222,#666)' },
  { id: 'matte',   name: 'Matte',  css: 'saturate(0) brightness(1.05) contrast(1.1)', preview: 'linear-gradient(#d0d0d0,#888)' },
  { id: 'rosy',    name: 'Rosy',   css: 'sepia(0.4) saturate(1.6) hue-rotate(-10deg)', preview: 'linear-gradient(#c04080,#804080)' },
  { id: 'sunny',   name: 'Sunny',  css: 'brightness(1.2) contrast(0.85) saturate(1.2)', preview: 'linear-gradient(#fffbd0,#f0e890)' },
];

export const SKINS = {
  silver: { border: '#8a8278', tick: '#8a8278', tag: 'Canon',  tagBg: 'rgba(216,208,192,.85)', tagCol: '#444' },
  pink:   { border: '#d07088', tick: '#d07088', tag: 'Canon',  tagBg: 'rgba(240,192,200,.85)', tagCol: '#8a3040' },
  gold:   { border: '#a07820', tick: '#a07820', tag: 'Nikon',  tagBg: 'rgba(212,170,64,.85)',  tagCol: '#4a3000' },
  green:  { border: '#506040', tick: '#607050', tag: 'Canon',  tagBg: 'rgba(138,158,128,.85)', tagCol: '#fff' },
  red:    { border: '#801828', tick: '#a02030', tag: 'Nikon',  tagBg: 'rgba(192,48,64,.85)',   tagCol: '#fff' },
  blue:   { border: '#304870', tick: '#5070a0', tag: 'Sony',   tagBg: 'rgba(112,144,192,.85)', tagCol: '#fff' },
  black:  { border: '#222',    tick: '#444',    tag: 'Leica',  tagBg: 'rgba(30,30,30,.9)',     tagCol: '#d0d0d0' },
};

export const CREDIT = '@shardulRD';

// ── canvas helpers ──────────────────────────────────────────

function fillBg(ctx, layout, W, H) {
  ctx.fillStyle = layout.bg;
  ctx.fillRect(0, 0, W, H);

  if (layout.id === 'checker') {
    const sz = Math.max(8, Math.round(W / 10));
    for (let r = 0; r < Math.ceil(H / sz); r++)
      for (let c = 0; c < Math.ceil(W / sz); c++) {
        ctx.fillStyle = (r + c) % 2 === 0 ? '#111' : '#f5f0c8';
        ctx.fillRect(c * sz, r * sz, sz, sz);
      }
  } else if (layout.id === 'gingham') {
    const s = Math.max(10, Math.round(W / 20));
    for (let r = 0; r < Math.ceil(H / s); r++)
      for (let c = 0; c < Math.ceil(W / s); c++) {
        ctx.fillStyle = (r + c) % 2 === 0 ? '#4a6080' : 'rgba(255,255,255,.55)';
        ctx.fillRect(c * s, r * s, s, s);
      }
  } else if (layout.id === 'groovy') {
    const cols = ['#ff9a3c', '#7c3aed', '#f5c800', '#22c55e', '#ef4444'];
    for (let i = 0; i < 20; i++) {
      ctx.fillStyle = cols[i % cols.length];
      ctx.fillRect(0, i * (H / 20), W, H / 20);
    }
  } else if (layout.id === 'cow') {
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, W, H);
    const spots = [
      [0.1,0.04,0.1,0.07],[0.42,0.03,0.07,0.05],[0.62,0.1,0.09,0.07],
      [0.18,0.2,0.07,0.05],[0.55,0.22,0.08,0.06],[0.14,0.36,0.09,0.07],
      [0.5,0.32,0.07,0.05],[0.68,0.4,0.07,0.05],[0.1,0.48,0.08,0.06],
      [0.52,0.46,0.1,0.07],[0.2,0.58,0.07,0.05],[0.62,0.56,0.09,0.07],
      [0.13,0.7,0.09,0.07],[0.48,0.66,0.07,0.05],[0.7,0.72,0.07,0.05],
    ];
    ctx.fillStyle = '#222';
    spots.forEach(([px, py, rx, ry]) => {
      ctx.beginPath();
      ctx.ellipse(px * W, py * H, rx * W, ry * H, 0.3, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (layout.id === 'film') {
    ctx.fillStyle = '#1a1a1a';
    ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 20; i++) {
      ctx.fillStyle = '#333';
      ctx.fillRect(2, i * (H / 18), 6, H / 24);
      ctx.fillRect(W - 8, i * (H / 18), 6, H / 24);
    }
  } else if (layout.id === 'navy') {
    ctx.fillStyle = '#1e2d4a';
    ctx.fillRect(0, 0, W, H);
  }
}

function drawBorderAccent(ctx, layout, W, H) {
  if (['classic', 'pastel', 'retropink', 'y2kgold', 'minimal'].includes(layout.id)) {
    ctx.strokeStyle = layout.border;
    ctx.lineWidth = Math.max(3, W * 0.015);
    ctx.strokeRect(2, 2, W - 4, H - 4);
  }
  if (layout.id === 'y2kgold') {
    ctx.strokeStyle = '#c8940a';
    ctx.lineWidth = 1;
    const s = 12;
    [[s,s,s+10,s],[s,s,s,s+10],[W-s,s,W-s-10,s],[W-s,s,W-s,s+10],
     [s,H-s,s+10,H-s],[s,H-s,s,H-s-10],[W-s,H-s,W-s-10,H-s],[W-s,H-s,W-s,H-s-10]
    ].forEach(([x1,y1,x2,y2]) => { ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke(); });
  }
  if (layout.id === 'darkglam') {
    ctx.strokeStyle = '#f5c800';
    ctx.lineWidth = 2;
    ctx.strokeRect(4, 4, W - 8, H - 8);
  }
  if (layout.id === 'navy') {
    ctx.strokeStyle = '#5b8fd4';
    ctx.lineWidth = 2;
    ctx.strokeRect(4, 4, W - 8, H - 8);
  }
}

function drawWatermarks(ctx, W, H, userWm, wmPos) {
  const pad = Math.max(8, W * 0.05);
  ctx.save();

  if (wmPos === 'diagonal') {
    // tiled diagonal watermark
    if (userWm) {
      ctx.globalAlpha = 0.07;
      ctx.fillStyle = '#000';
      ctx.font = `bold ${Math.round(W * 0.085)}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.translate(W / 2, H / 2);
      ctx.rotate(-Math.PI / 5);
      for (let r = -2; r <= 2; r++)
        for (let c = -1; c <= 1; c++)
          ctx.fillText(userWm, c * W * 0.7, r * H * 0.22);
      ctx.restore();
      ctx.save();
    }
    ctx.globalAlpha = 0.06;
    ctx.fillStyle = '#000';
    ctx.font = `${Math.round(W * 0.055)}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.translate(W / 2, H / 2 + 18);
    ctx.rotate(-Math.PI / 5);
    for (let r = -2; r <= 2; r++)
      for (let c = -1; c <= 1; c++)
        ctx.fillText(CREDIT, c * W * 0.7, r * H * 0.22);
  } else {
    // user watermark
    if (userWm) {
      ctx.globalAlpha = 0.22;
      ctx.fillStyle = '#000';
      ctx.font = `bold ${Math.round(W * 0.07)}px sans-serif`;
      let tx, ty;
      if (wmPos === 'bottom-right')       { ctx.textAlign = 'right';  tx = W - pad; ty = H - pad * 2.5; }
      else if (wmPos === 'bottom-left')   { ctx.textAlign = 'left';   tx = pad;     ty = H - pad * 2.5; }
      else                                { ctx.textAlign = 'center'; tx = W / 2;   ty = H - pad * 2.5; }
      ctx.fillText(userWm, tx, ty);
    }
    // always-present credit
    ctx.globalAlpha = 0.10;
    ctx.fillStyle = '#000';
    ctx.font = `${Math.round(W * 0.048)}px sans-serif`;
    ctx.textAlign = wmPos === 'bottom-left' ? 'right' : 'left';
    ctx.fillText(CREDIT, wmPos === 'bottom-left' ? W - pad : pad, H - pad * 0.8);
  }
  ctx.restore();
}

export function renderStripToCanvas(canvas, layout, photos, userWm = '', wmPos = 'bottom-right') {
  const W = 200, H = 500, PW = 164, PH = 108, PX = 18;
  const n = photos.length;
  const spacing = (H - 20 - n * PH) / (n + 1);
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  fillBg(ctx, layout, W, H);

  const PYs = Array.from({ length: n }, (_, i) => 10 + spacing + i * (PH + spacing));

  return Promise.all(
    photos.map((src, i) =>
      new Promise(res => {
        const img = new Image();
        img.onload = () => {
          ctx.drawImage(img, PX, PYs[i], PW, PH);
          ctx.strokeStyle = layout.border;
          ctx.lineWidth = 2;
          ctx.strokeRect(PX, PYs[i], PW, PH);
          res();
        };
        img.onerror = res;
        img.src = src;
      })
    )
  ).then(() => {
    drawBorderAccent(ctx, layout, W, H);
    ctx.fillStyle = layout.accent;
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    const dateStr = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    ctx.fillText(dateStr, W / 2, H - 22);
    drawWatermarks(ctx, W, H, userWm, wmPos);
  });
}

export function drawThumbToCanvas(canvas, layout, photos = []) {
  const W = 80, H = 200, PW = 64, PH = 40, PX = 8;
  const n = 3;
  const spacing = (H - 16 - n * PH) / (n + 1);
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  fillBg(ctx, layout, W, H);

  for (let i = 0; i < n; i++) {
    const py = 8 + spacing + i * (PH + spacing);
    if (photos[i]) {
      const img = new Image();
      img.src = photos[i];
      try { ctx.drawImage(img, PX, py, PW, PH); } catch (_) {}
    } else {
      ctx.fillStyle = ['darkglam','film','navy'].includes(layout.id) ? '#333' : '#ddd';
      ctx.fillRect(PX, py, PW, PH);
      ctx.fillStyle = ['darkglam','film','navy'].includes(layout.id) ? '#666' : '#aaa';
      ctx.font = '8px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('photo', PX + PW / 2, py + PH / 2 + 3);
    }
    ctx.strokeStyle = layout.border;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(PX, py, PW, PH);
  }
  drawBorderAccent(ctx, layout, W, H);
  ctx.fillStyle = layout.accent;
  ctx.font = 'bold 7px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }), W / 2, H - 4);
}
