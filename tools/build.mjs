// Copie dans dist/ ce qui doit être en ligne, rien d'autre.
import { cpSync, mkdirSync, readFileSync, rmSync } from 'node:fs'; const R = new URL('../', import.meta.url), D = new URL('dist/', R); rmSync(D, { recursive: true, force: true }); mkdirSync(D);
for (const f of ['index.html', 'style.css', 'icon.svg', 'src', 'polices', 'data']) cpSync(new URL(f, R), new URL(f, D), { recursive: true });
console.log('dist/ prêt,', JSON.parse(readFileSync(new URL('data/index.json', D))).length, 'lieux');
