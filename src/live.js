// N'importe quelle côte, calculée dans le navigateur : mêmes règles que les lieux préparés.
import { PERIODS, cloudUrl, find, frame, imageUrl } from './sat.js'; import { classify, hide, smooth } from './water.js';
export const SIZE = 700;
/** Une requête bloquée est abandonnée au bout de 20 s, puis retentée une fois. */
const limit = (signal) => AbortSignal.any([signal, AbortSignal.timeout(20000)]);
async function image(url, signal) { const store = globalThis.caches ? await caches.open('estran-1').catch(() => null) : null, hit = store && (await store.match(url)); for (let i = 0; ; i++) { try { const r = hit ?? (await fetch(url, { signal: limit(signal) })); if (!r.ok) throw new Error('image ' + r.status); if (!hit && store) await store.put(url, r.clone()).catch(() => {}); return await createImageBitmap(await r.blob(), { colorSpaceConversion: 'none' }); } catch (e) { if (signal.aborted || i >= 1) throw e; } } }
export async function loadLive({ lat, lon, km, signal, onFrame }) {
  const pixels = async (u) => { const b = await image(u, signal), g = new OffscreenCanvas(b.width, b.height).getContext('2d'); g.drawImage(b, 0, 0); return g.getImageData(0, 0, b.width, b.height).data; };
  const box = frame(lat, lon, km), queue = [...PERIODS].filter(([a]) => a <= new Date().getUTCFullYear()), out = []; let done = 0; const total = queue.length; queue.sort((a, b) => Math.min(a[0] - 1984, 2027 - a[0]) - Math.min(b[0] - 1984, 2027 - b[0]));
  const work = async () => { while (queue.length) { const p = queue.shift(); try { const f = await find(box, p, { signal: limit(signal), pixels }).catch((e) => { if (signal.aborted) throw e; return find(box, p, { signal: limit(signal), pixels }); }); if (f) { const [qa, photo, bands] = await Promise.all([pixels(cloudUrl(f.id, box)), image(imageUrl(f.id, box, SIZE, 'photo'), signal), image(imageUrl(f.id, box, SIZE, 'bands'), signal)]), g = new OffscreenCanvas(SIZE, SIZE).getContext('2d', { willReadFrequently: true }); g.drawImage(bands, 0, 0); out.push({ date: f.properties.datetime.slice(0, 10), photo, mask: hide(smooth(classify(g.getImageData(0, 0, SIZE, SIZE).data), SIZE), SIZE, qa) }); out.sort((a, b) => a.date.localeCompare(b.date)); } } catch (e) { if (signal.aborted) throw e; } onFrame?.(out, ++done, total); } };
  await Promise.all([work(), work(), work(), work()]); return { box, frames: out };
}
