const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const js = fs.readFileSync(path.join(root, 'js/app.js'), 'utf8');
const css = fs.readFileSync(path.join(root, 'styles.css'), 'utf8');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
const duplicates = ids.filter((id, i) => ids.indexOf(id) !== i);
if (duplicates.length) throw new Error(`Doppelte HTML-IDs: ${duplicates.join(', ')}`);
for (const [, file] of html.matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g)) {
  if (/^(https?:)?\/\//.test(file)) continue;
  if (!fs.existsSync(path.join(root, file))) throw new Error(`Fehlende Ressource: ${file}`);
}
for (const required of ['KreativeStudio', 'validateProjectData', 'sanitizedSvg', 'kreativestudio-project']) {
  if (!(html + js).includes(required)) throw new Error(`Erwarteter Bestandteil fehlt: ${required}`);
}
if (!css.trim() || !js.trim()) throw new Error('CSS oder JavaScript ist leer.');
console.log(`Static checks passed: ${ids.length} eindeutige IDs, lokale Ressourcen vorhanden.`);
