import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
const d = dirname(fileURLToPath(import.meta.url));
const rd = f => readFileSync(join(d, f), 'utf8');
const order = ['core.js','extra-tools.js','features_a.js','features_b.js','features_c.js'];
const out = order.map(rd).join('\n') + '\nboot();\nsetTimeout(() => {\n' + rd('features_d.js') + '\n}, 60);\n})();\n';
writeFileSync(join(d, '..', 'app.js'), out);
console.log('built app.js', out.length, 'bytes');
