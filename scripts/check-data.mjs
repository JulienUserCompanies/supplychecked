// Validates src/data/forwarders.json before every build. Exits non-zero on any problem,
// so a bad edit (by a person or a scheduled run) can't publish a broken site.
import { readFileSync } from 'node:fs';

const file = new URL('../src/data/forwarders.json', import.meta.url);
const specialisms = new Set(['customs-clearance', 'air-freight', 'sea-freight', 'road-freight', 'warehousing']);
const aeoTypes = new Set(['AEOC', 'AEOS', 'AEOF']);
const isUrl = (s) => { try { return ['http:', 'https:'].includes(new URL(s).protocol); } catch { return false; } };
const isDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));

let data;
try { data = JSON.parse(readFileSync(file, 'utf8')); } catch (e) { console.error('forwarders.json is not valid JSON:', e.message); process.exit(1); }
if (!Array.isArray(data)) { console.error('forwarders.json must be an array'); process.exit(1); }

const errors = [];
const slugs = new Set();
data.forEach((c, i) => {
  const at = `#${i} ${c?.name ?? '(no name)'}`;
  for (const k of ['slug', 'name', 'company', 'services', 'region', 'country', 'checked']) {
    if (typeof c[k] !== 'string' || !c[k].trim()) errors.push(`${at}: missing ${k}`);
  }
  for (const k of ['address', 'city', 'postcode', 'phone', 'website']) {
    if (c[k] !== undefined && typeof c[k] !== 'string') errors.push(`${at}: ${k} must be text ("" if unknown)`);
  }
  if (c.slug && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(c.slug)) errors.push(`${at}: slug must be lower-case words joined by hyphens`);
  if (slugs.has(c.slug)) errors.push(`${at}: duplicate slug ${c.slug}`);
  slugs.add(c.slug);
  if (!Array.isArray(c.specialisms) || !c.specialisms.length || c.specialisms.some((t) => !specialisms.has(t))) errors.push(`${at}: specialisms must be some of ${[...specialisms].join(', ')}`);
  if (!Array.isArray(c.modes) || !c.modes.length) errors.push(`${at}: needs at least one mode/service in "modes"`);
  if (!Array.isArray(c.aeoTypes)) errors.push(`${at}: aeoTypes must be a list ([] if none stated)`);
  if (c.aeoTypes?.some((t) => !aeoTypes.has(t))) errors.push(`${at}: aeoTypes must be some of ${[...aeoTypes].join(', ')}`);
  if (c.checked && !isDate(c.checked)) errors.push(`${at}: checked must be YYYY-MM-DD`);
  if (c.website && !isUrl(c.website)) errors.push(`${at}: website is not a URL`);
  if (!Array.isArray(c.sources) || !c.sources.length || c.sources.some((s) => !isUrl(s))) errors.push(`${at}: needs at least one source URL`);
  if (typeof c.featured !== 'boolean') errors.push(`${at}: featured must be true or false`);
});

if (errors.length) {
  console.error(`forwarders.json has ${errors.length} problem(s):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`forwarders.json OK: ${data.length} forwarders/customs agents.`);
