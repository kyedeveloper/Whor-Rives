import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
const d = dirname(fileURLToPath(import.meta.url));
const rd = f => readFileSync(join(d, f), 'utf8');
const order = ['icons.js', 'core.js','extra-tools.js','features_a.js','features_b.js','features_c.js','social.js'];
const out = order.map(rd).join('\n') + '\nboot();\nsetTimeout(() => {\n' + rd('features_d.js') + '\n' + rd('features_e.js') + '\ninitSocial();\n}, 60);\nsetTimeout(() => { try { hydrateIcons(); } catch (e) {} }, 0);\n})();\n';
writeFileSync(join(d, '..', 'app.js'), out);
// ikon elemen di index.html
console.log('built app.js', out.length, 'bytes');
