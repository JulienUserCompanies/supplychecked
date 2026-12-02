import raw from '../data/forwarders.json';
import { site } from '../site.config.mjs';

export const slugify = (s) =>
  String(s).toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

export const forwarders = raw
  .filter((c) => c && c.name && c.slug)
  .map((c) => ({ ...c, regionSlug: slugify(c.region), countrySlug: slugify(c.country) }))
  .sort((a, b) => (b.featured === true) - (a.featured === true) || (b.aeoTypes?.length || 0) - (a.aeoTypes?.length || 0) || a.name.localeCompare(b.name));

export const regions = Object.values(
  forwarders.reduce((acc, c) => {
    acc[c.regionSlug] ??= { slug: c.regionSlug, name: c.region, country: c.country, items: [] };
    acc[c.regionSlug].items.push(c);
    return acc;
  }, {}),
).sort((a, b) => b.items.length - a.items.length || a.name.localeCompare(b.name));

export const specialisms = site.specialisms.map((t) => ({ ...t, items: forwarders.filter((c) => c.specialisms?.includes(t.slug)) }));

export const specialismName = (slug) => site.specialisms.find((t) => t.slug === slug)?.name ?? slug;

export const aeoTypeName = (key) => site.aeoTypes[key] ?? key;

/** AEO status types across the index, most common first, for the filter page. */
export const aeoTypeCounts = Object.entries(
  forwarders.flatMap((c) => c.aeoTypes || []).reduce((m, k) => ((m[k] = (m[k] || 0) + 1), m), {}),
).sort((a, b) => b[1] - a[1]);

const fmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const formatDate = (iso) => {
  if (!iso) return '';
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? String(iso) : fmt.format(d);
};

export const place = (c) => [c.city, c.postcode].filter(Boolean).join(', ');

export const host = (u) => {
  try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return u; }
};

export const lastChecked = forwarders.reduce((m, c) => (c.checked > m ? c.checked : m), '');

/** Pages only go live with at least this many listings. */
export const MIN_LISTINGS = 3;

const groupBy = (items, keyFn, make) =>
  Object.values(items.reduce((acc, c) => { for (const k of [].concat(keyFn(c))) { acc[k] ??= make(c, k); acc[k].items.push(c); } return acc; }, {}));

export const countries = groupBy(forwarders, (c) => c.countrySlug, (c) => ({ slug: c.countrySlug, name: c.country, items: [] }))
  .sort((a, b) => b.items.length - a.items.length || a.name.localeCompare(b.name));

export const liveCountries = countries.filter((x) => x.items.length >= MIN_LISTINGS);

/** One page per AEO status type with enough forwarders holding it. */
export const aeoStatusPages = groupBy(forwarders, (c) => (c.aeoTypes || []).map(slugify), (c, k) => ({
  slug: k,
  key: (c.aeoTypes || []).find((x) => slugify(x) === k),
  items: [],
}))
  .filter((x) => x.items.length >= MIN_LISTINGS)
  .sort((a, b) => b.items.length - a.items.length || a.key.localeCompare(b.key));
