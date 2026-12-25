// L'image à partager : avant, après, et la phrase. 1080 × 1350.
export async function poster({ name, before, after, from, to, text, credit }) {
  await Promise.all(['400 90px "Old Standard TT"', '400 40px "Old Standard TT"', '600 30px "Barlow Condensed"'].map((f) => document.fonts.load(f))); const W = 1080, H = 1350, M = 54, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), INK = '#1B2A33';
  const wrap = (t, w) => { const L = ['']; for (const x of t.split(' ')) { const n = L.at(-1) ? `${L.at(-1)} ${x}` : x; if (g.measureText(n).width > w && L.at(-1)) L.push(x); else L[L.length - 1] = n; } return L; };
  g.fillStyle = '#F4EBCF'; g.fillRect(0, 0, W, H); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(20, 20, W - 40, H - 40); g.fillStyle = INK; for (let i = 0; i < 26; i += 2) { const s = (W - 40) / 26; g.fillRect(20 + i * s, 20, s, 10); g.fillRect(20 + i * s, H - 30, s, 10); }
  let size = 100; do { g.font = `400 ${(size -= 4)}px "Old Standard TT"`; } while (g.measureText(name).width > W - 2 * M && size > 44); g.textBaseline = 'alphabetic'; g.fillText(name, M, 158, W - 2 * M);
  const S = (W - 2 * M - 16) / 2; [[before, from, M], [after, to, M + S + 16]].forEach(([im, y, x]) => { g.drawImage(im, x, 200, S, S); g.strokeRect(x, 200, S, S); g.font = '400 84px "Old Standard TT"'; g.fillText(y, x, 200 + S + 84); });
  let y = 200 + S + 180; for (let f = 52; f > 30; f -= 2) { g.font = `400 ${f}px "Old Standard TT"`; const L = wrap(text, W - 2 * M); if (L.length * f * 1.25 < H - 130 - y || f === 32) { for (const l of L) { g.fillText(l, M, y); y += f * 1.25; } break; } }
  g.font = '600 28px "Barlow Condensed"'; g.fillText(credit, M, H - 66, W - 2 * M); return new Promise((r) => c.toBlob(r, 'image/png'));
}
