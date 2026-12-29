// Validates src/data/riskEvents.json before every build, same discipline as check-data.mjs.
import { readFileSync } from 'node:fs';

const file = new URL('../src/data/riskEvents.json', import.meta.url);
const severities = new Set(['low', 'medium', 'high']);
const isUrl = (s) => { try { return ['http:', 'https:'].includes(new URL(s).protocol); } catch { return false; } };
const isDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));

let data;
try { data = JSON.parse(readFileSync(file, 'utf8')); } catch (e) { console.error('riskEvents.json is not valid JSON:', e.message); process.exit(1); }
if (!Array.isArray(data)) { console.error('riskEvents.json must be an array'); process.exit(1); }

const errors = [];
const slugs = new Set();
data.forEach((e, i) => {
  const at = `#${i} ${e?.headline ?? '(no headline)'}`;
  for (const k of ['slug', 'headline', 'summary', 'severity']) {
    if (typeof e[k] !== 'string' || !e[k].trim()) errors.push(`${at}: missing ${k}`);
  }
  if (e.slug && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(e.slug)) errors.push(`${at}: slug must be lower-case words joined by hyphens`);
  if (slugs.has(e.slug)) errors.push(`${at}: duplicate slug ${e.slug}`);
  slugs.add(e.slug);
  if (!isDate(e.date)) errors.push(`${at}: date must be YYYY-MM-DD`);
  if (!isDate(e.checked)) errors.push(`${at}: checked must be YYYY-MM-DD`);
  if (e.severity && !severities.has(e.severity)) errors.push(`${at}: severity must be one of ${[...severities].join(', ')}`);
  for (const k of ['regions', 'routes', 'commodities', 'tags']) {
    if (!Array.isArray(e[k]) || !e[k].length) errors.push(`${at}: ${k} must be a non-empty list`);
  }
  if (!Array.isArray(e.sources) || !e.sources.length) errors.push(`${at}: needs at least one source`);
  for (const s of e.sources || []) {
    if (!s || typeof s.title !== 'string' || !s.title.trim() || !isUrl(s.url)) errors.push(`${at}: each source needs a title and a valid URL`);
  }
});

if (errors.length) {
  console.error(`riskEvents.json has ${errors.length} problem(s):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`riskEvents.json OK: ${data.length} risk events.`);
