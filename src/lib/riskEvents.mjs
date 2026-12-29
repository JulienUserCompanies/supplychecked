import raw from '../data/riskEvents.json';
import { slugify } from './data.mjs';

export const riskEvents = [...raw].sort((a, b) => b.date.localeCompare(a.date));

const fmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const formatEventDate = (iso) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? String(iso) : fmt.format(d);
};

const counts = (key) => {
  const m = new Map();
  for (const e of riskEvents) for (const v of e[key] || []) m.set(v, (m.get(v) || 0) + 1);
  return [...m.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
};

export const riskRegions = counts('regions');
export const riskRoutes = counts('routes');
export const riskCommodities = counts('commodities');
export const riskTags = counts('tags');

export const severityLabel = { low: 'Low', medium: 'Medium', high: 'High' };

export const lastRiskChecked = riskEvents.reduce((m, e) => (e.checked > m ? e.checked : m), '');

export { slugify };
