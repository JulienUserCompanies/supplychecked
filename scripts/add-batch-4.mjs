// One-shot script to add batch-4 verified forwarder/customs-agent listings.
// Each entry's AEO status is verified against an official government register
// (Swiss BAZG AEO company list, Norwegian Customs AEOS-holder list, or Finnish
// Customs Customs+ customer list) or the company's own primary source.
import { readFileSync, writeFileSync } from 'node:fs';

const path = new URL('../src/data/forwarders.json', import.meta.url);
const existing = JSON.parse(readFileSync(path, 'utf8'));

const checked = '2026-12-23';

const newEntries = [
  // --- Switzerland (BAZG / Federal Office for Customs and Border Security AEO company list) ---
  {
    slug: 'dachser-spedition-regensdorf',
    name: 'Dachser Spedition AG',
    company: 'Dachser Spedition AG',
    address: 'Althardstrasse 355',
    city: 'Regensdorf',
    postcode: '8105',
    region: 'Zurich',
    country: 'Switzerland',
    phone: '+41 44 809 43 43',
    website: 'https://www.dachser.ch',
    services: 'Swiss arm of the Dachser global logistics network, offering air and sea freight forwarding, road transport and customs clearance. Holds general AEO status under the Swiss AEO programme; the specific tier is not published by the Federal Office for Customs and Border Security.',
    specialisms: ['customs-clearance', 'air-freight', 'sea-freight', 'road-freight', 'warehousing'],
    modes: ['Air freight', 'Sea freight', 'Road freight', 'Customs clearance', 'Warehousing'],
    aeoTypes: [],
    checked,
    sources: [
      'https://www.bazg.admin.ch/dam/it/sd-web/fJPTNZCnARWE/AEO-Firmen-Liste-internet%20-%20Stand_2026_05_01%20-alphabetisch.pdf',
      'https://opencorporates.com/companies/ch/41439'
    ],
    featured: false
  },
  {
    slug: 'jcl-logistics-switzerland-baar',
    name: 'JCL Logistics Switzerland AG',
    company: 'JCL Logistics Switzerland AG',
    address: 'Zugerstrasse 77',
    city: 'Baar',
    postcode: '6340',
    region: 'Zug',
    country: 'Switzerland',
    phone: '+41 61 467 12 95',
    website: 'https://jcl-logistics.com',
    services: 'Headquarters of the JCL Logistics group, operating road and rail, air and ocean, contract logistics and customs services from more than 40 locations across seven countries. Holds general AEO status; the specific tier is not published by the Federal Office for Customs and Border Security.',
    specialisms: ['customs-clearance', 'road-freight', 'air-freight', 'sea-freight', 'warehousing'],
    modes: ['Road freight', 'Rail freight', 'Air freight', 'Sea freight', 'Contract logistics', 'Customs clearance'],
    aeoTypes: [],
    checked,
    sources: [
      'https://www.bazg.admin.ch/dam/it/sd-web/fJPTNZCnARWE/AEO-Firmen-Liste-internet%20-%20Stand_2026_05_01%20-alphabetisch.pdf',
      'https://jcl-logistics.com/en/jcl-ag-moves-headquarters-to-baar'
    ],
    featured: false
  },
  {
    slug: 'kintetsu-world-express-schweiz-bassersdorf',
    name: 'Kintetsu World Express (Schweiz) AG',
    company: 'Kintetsu World Express (Schweiz) AG',
    address: 'Grindelstrasse 5',
    city: 'Bassersdorf',
    postcode: '8303',
    region: 'Zurich',
    country: 'Switzerland',
    phone: '',
    website: 'https://www.kwe.com',
    services: 'Swiss subsidiary of the Japanese global forwarder Kintetsu World Express, providing air and sea freight forwarding near Zurich Airport. Holds general AEO status; the specific tier is not published by the Federal Office for Customs and Border Security.',
    specialisms: ['air-freight', 'sea-freight', 'customs-clearance'],
    modes: ['Air freight', 'Sea freight', 'Customs clearance'],
    aeoTypes: [],
    checked,
    sources: [
      'https://www.bazg.admin.ch/dam/it/sd-web/fJPTNZCnARWE/AEO-Firmen-Liste-internet%20-%20Stand_2026_05_01%20-alphabetisch.pdf',
      'https://onlineinfo.ch/company/kintetsu-world-express-schweiz-ag---che-106-831-922/pdf'
    ],
    featured: false
  },
  {
    slug: 'kuehne-nagel-glattpark-opfikon',
    name: 'Kühne + Nagel Aktiengesellschaft',
    company: 'Kühne + Nagel Aktiengesellschaft',
    address: 'Wright-Strasse 1',
    city: 'Glattpark (Opfikon)',
    postcode: '8152',
    region: 'Zurich',
    country: 'Switzerland',
    phone: '',
    website: 'https://www.kuehne-nagel.com',
    services: 'Swiss operating company of the global Kuehne+Nagel logistics group, offering air, sea and road freight forwarding, contract logistics and customs clearance. Holds general AEO status; the specific tier is not published by the Federal Office for Customs and Border Security.',
    specialisms: ['customs-clearance', 'air-freight', 'sea-freight', 'road-freight', 'warehousing'],
    modes: ['Air freight', 'Sea freight', 'Road freight', 'Contract logistics', 'Customs clearance'],
    aeoTypes: [],
    checked,
    sources: [
      'https://www.bazg.admin.ch/dam/it/sd-web/fJPTNZCnARWE/AEO-Firmen-Liste-internet%20-%20Stand_2026_05_01%20-alphabetisch.pdf',
      'https://www.local.ch/de/q/glattpark-opfikon/transport'
    ],
    featured: false
  },
  {
    slug: 'scan-global-logistics-avenches',
    name: 'Scan Global Logistics Sàrl',
    company: 'Scan Global Logistics Sàrl',
    address: 'Route de la Plaine 45',
    city: 'Avenches',
    postcode: '1580',
    region: 'Vaud',
    country: 'Switzerland',
    phone: '',
    website: 'https://www.scangl.com',
    services: 'Swiss branch of the Nordic-headquartered global logistics provider Scan Global Logistics, formed from its 2023 acquisition of Belglobe, offering air, sea and road freight forwarding. Holds general AEO status; the specific tier is not published by the Federal Office for Customs and Border Security.',
    specialisms: ['air-freight', 'sea-freight', 'road-freight', 'customs-clearance'],
    modes: ['Air freight', 'Sea freight', 'Road freight', 'Express deliveries'],
    aeoTypes: [],
    checked,
    sources: [
      'https://www.bazg.admin.ch/dam/it/sd-web/fJPTNZCnARWE/AEO-Firmen-Liste-internet%20-%20Stand_2026_05_01%20-alphabetisch.pdf',
      'https://www.scangl.com/news/scan-global-logistics-acquires-belglobe-in-switzerland-to-gain-entry-to-a-key-market-in-europe/'
    ],
    featured: false
  },
  {
    slug: 'streck-transport-mohlin',
    name: 'Streck Transport AG',
    company: 'Streck Transport AG',
    address: 'Industriestrasse 30',
    city: 'Möhlin',
    postcode: '4313',
    region: 'Aargau',
    country: 'Switzerland',
    phone: '',
    website: 'https://www.streck-transport.de/en',
    services: 'Road haulier and customs declarant based in the Germany-France-Switzerland tri-border area, handling national and international general cargo transport and customs clearance at the Möhlin border crossing. Holds general AEO status; the specific tier is not published by the Federal Office for Customs and Border Security.',
    specialisms: ['road-freight', 'customs-clearance'],
    modes: ['Road freight', 'Customs clearance'],
    aeoTypes: [],
    checked,
    sources: [
      'https://www.bazg.admin.ch/dam/it/sd-web/fJPTNZCnARWE/AEO-Firmen-Liste-internet%20-%20Stand_2026_05_01%20-alphabetisch.pdf',
      'https://business-monitor.ch/fr/companies/249061-streck-transport-ag'
    ],
    featured: false
  },
  {
    slug: 'leschaco-suisse-basel',
    name: 'Leschaco (Suisse) SA',
    company: 'Leschaco (Suisse) SA',
    address: 'Steinengraben 55',
    city: 'Basel',
    postcode: '4002',
    region: 'Basel-Stadt',
    country: 'Switzerland',
    phone: '+41 61 201 14 74',
    website: 'https://www.leschaco.com',
    services: 'Basel office of the German logistics group Leschaco, offering sea and air freight forwarding and multilingual customs clearance and consulting leveraging Basel\u2019s Rhine connections to Antwerp, Rotterdam and Amsterdam. Holds general AEO status; the specific tier is not published by the Federal Office for Customs and Border Security.',
    specialisms: ['air-freight', 'sea-freight', 'customs-clearance'],
    modes: ['Air freight', 'Sea freight', 'Customs clearance', 'Customs consulting'],
    aeoTypes: [],
    checked,
    sources: [
      'https://www.bazg.admin.ch/dam/it/sd-web/fJPTNZCnARWE/AEO-Firmen-Liste-internet%20-%20Stand_2026_05_01%20-alphabetisch.pdf',
      'https://www.leschaco.com/en/global-presence/emeai/switzerland/leschaco-suisse-sa.html'
    ],
    featured: false
  },

  // --- Norway (Norwegian Customs / toll.no AEOS-holder list) ---
  {
    slug: 'dhl-global-forwarding-norway-skedsmokorset',
    name: 'DHL Global Forwarding Norway AS',
    company: 'DHL Global Forwarding Norway AS',
    address: 'Gneisveien 3',
    city: 'Skedsmokorset',
    postcode: '2020',
    region: 'Viken',
    country: 'Norway',
    phone: '+47 66 92 80 00',
    website: 'https://www.dhl.no',
    services: 'Norwegian freight-forwarding arm of DHL Group, handling air, sea and road freight forwarding and customs clearance from its Oslo-area office. Certified AEOS (Authorised Economic Operator \u2013 Security and Safety) by Norwegian Customs.',
    specialisms: ['air-freight', 'sea-freight', 'road-freight', 'customs-clearance'],
    modes: ['Air freight', 'Sea freight', 'Road freight', 'Customs clearance'],
    aeoTypes: ['AEOS'],
    checked,
    sources: [
      'https://www.toll.no/files/65a07a0d476cb8c8b602e2606938c2c118b46fbd.pdf',
      'https://www.dhl.com/content/dam/dhl/local/no/dhl-freight/documents/pdf/no-freight-customer-letter-rate-adjustment-mobility-package-25082022.pdf'
    ],
    featured: false
  },
  {
    slug: 'dhl-express-norway-oslo',
    name: 'DHL Express (Norway) AS',
    company: 'DHL Express (Norway) AS',
    address: 'Postboks 154 Leirdal',
    city: 'Oslo',
    postcode: '1009',
    region: 'Oslo',
    country: 'Norway',
    phone: '+47 21 00 22 00',
    website: 'https://www.dhl.com/no-en',
    services: 'Norwegian express and courier arm of DHL Group, handling time-critical international shipments and related customs clearance. Certified AEOS (Authorised Economic Operator \u2013 Security and Safety) by Norwegian Customs.',
    specialisms: ['air-freight', 'customs-clearance'],
    modes: ['Express courier', 'Air freight', 'Customs clearance'],
    aeoTypes: ['AEOS'],
    checked,
    sources: [
      'https://www.toll.no/files/65a07a0d476cb8c8b602e2606938c2c118b46fbd.pdf',
      'https://dhl.com/no-en/home/footer/legal-notice.html'
    ],
    featured: false
  },
  {
    slug: 'logi-trans-tananger',
    name: 'Logi Trans AS',
    company: 'Logi Trans AS',
    address: '',
    city: 'Tananger',
    postcode: '',
    region: 'Rogaland',
    country: 'Norway',
    phone: '',
    website: '',
    services: 'Stavanger-area freight forwarder offering project management, advanced freight forwarding, hub and storage services and customs clearance. Certified AEOS (Authorised Economic Operator \u2013 Security and Safety) by Norwegian Customs.',
    specialisms: ['customs-clearance', 'warehousing'],
    modes: ['Freight forwarding', 'Project cargo', 'Customs clearance', 'Storage'],
    aeoTypes: ['AEOS'],
    checked,
    sources: [
      'https://www.toll.no/files/65a07a0d476cb8c8b602e2606938c2c118b46fbd.pdf',
      'https://funnelfeedr.com/en/company/no/logi-trans-as-884048842'
    ],
    featured: false
  },
  {
    slug: 'leman-norway-drammen',
    name: 'LEMAN AS',
    company: 'LEMAN AS',
    address: 'Nedre Strandgate 80',
    city: 'Drammen',
    postcode: '3012',
    region: 'Viken',
    country: 'Norway',
    phone: '+47 32 26 74 50',
    website: 'https://leman.com',
    services: 'Norwegian arm of the Danish-founded Leman logistics group, offering road, rail, sea and air freight forwarding, warehousing and customs clearance from offices across Norway. Certified AEOS (Authorised Economic Operator \u2013 Security and Safety) by Norwegian Customs.',
    specialisms: ['road-freight', 'sea-freight', 'air-freight', 'warehousing', 'customs-clearance'],
    modes: ['Road freight', 'Rail freight', 'Sea freight', 'Air freight', 'Warehousing', 'Customs clearance'],
    aeoTypes: ['AEOS'],
    checked,
    sources: [
      'https://www.toll.no/files/65a07a0d476cb8c8b602e2606938c2c118b46fbd.pdf',
      'https://leman.com/?p=1168'
    ],
    featured: false
  },
  {
    slug: 'customs-support-norway-oslo',
    name: 'Customs Support Norway AS',
    company: 'Customs Support Norway AS',
    address: '',
    city: 'Oslo',
    postcode: '',
    region: 'Oslo',
    country: 'Norway',
    phone: '',
    website: 'https://www.customssupport.com',
    services: 'Norwegian arm of the Customs Support Group, a dedicated customs-clearance and trade-compliance specialist with over a century of combined experience serving food, health and other key industries. Certified AEOS (Authorised Economic Operator \u2013 Security and Safety) by Norwegian Customs.',
    specialisms: ['customs-clearance'],
    modes: ['Customs clearance', 'Trade compliance consulting'],
    aeoTypes: ['AEOS'],
    checked,
    sources: [
      'https://www.toll.no/files/65a07a0d476cb8c8b602e2606938c2c118b46fbd.pdf',
      'https://www.customssupport.com/pl/lokalizacje/norwegia/'
    ],
    featured: false
  },

  // --- Finland (Finnish Customs / Tulli Customs+ customer list, which requires AEO authorisation) ---
  {
    slug: 'steveco-kotka',
    name: 'Steveco Oy',
    company: 'Steveco Oy',
    address: 'Kirkkokatu 1',
    city: 'Kotka',
    postcode: '48100',
    region: 'Kymenlaakso',
    country: 'Finland',
    phone: '+358 5 23231',
    website: 'https://www.steveco.fi',
    services: 'Finland\u2019s leading stevedoring and port logistics company, operating container, RoRo and general-cargo terminals in Kotka and Helsinki, with full freight forwarding, customs clearance and warehousing services. A Customs+ customer of Finnish Customs, a status that requires AEO authorisation; the specific AEO tier is not published.',
    specialisms: ['sea-freight', 'customs-clearance', 'warehousing'],
    modes: ['Sea freight', 'Stevedoring', 'Customs clearance', 'Warehousing', 'Road transport'],
    aeoTypes: [],
    checked,
    sources: [
      'https://tulli.fi/businesses/customer-status-and-cooperation/customs-customer',
      'https://ek.fi/resilience-center-finland/solutions-from-finland/steveco/'
    ],
    featured: false
  },
  {
    slug: 'dachser-finland-air-sea-logistics-vantaa',
    name: 'DACHSER Finland Air & Sea Logistics Oy',
    company: 'DACHSER Finland Air & Sea Logistics Oy',
    address: 'Äyritie 8 B',
    city: 'Vantaa',
    postcode: '01510',
    region: 'Uusimaa',
    country: 'Finland',
    phone: '+358 9 825561',
    website: 'https://www.dachser.fi',
    services: 'Finnish air and sea freight forwarding arm of the Dachser logistics group, with further branches in Tampere and Lahti. A Customs+ customer of Finnish Customs, a status that requires AEO authorisation; the specific AEO tier is not published.',
    specialisms: ['air-freight', 'sea-freight', 'customs-clearance'],
    modes: ['Air freight', 'Sea freight', 'Customs clearance'],
    aeoTypes: [],
    checked,
    sources: [
      'https://tulli.fi/businesses/customer-status-and-cooperation/customs-customer',
      'https://largestcompanies.com/company/DACHSER-Finland-Air--Sea-Logistics-Oy-128597'
    ],
    featured: false
  },
  {
    slug: 'dhl-global-forwarding-finland-vantaa',
    name: 'DHL Global Forwarding (Finland) Oy',
    company: 'DHL Global Forwarding (Finland) Oy',
    address: 'Katriinantie 14-16',
    city: 'Vantaa',
    postcode: '01530',
    region: 'Uusimaa',
    country: 'Finland',
    phone: '+358 20 53311',
    website: 'https://www.dhl.fi',
    services: 'Finnish freight-forwarding arm of DHL Group, with further branches in Oulu, Tampere, Turku and Vaasa, handling air and sea freight forwarding and customs clearance. A Customs+ customer of Finnish Customs, a status that requires AEO authorisation; the specific AEO tier is not published.',
    specialisms: ['air-freight', 'sea-freight', 'customs-clearance'],
    modes: ['Air freight', 'Sea freight', 'Customs clearance'],
    aeoTypes: [],
    checked,
    sources: [
      'https://tulli.fi/businesses/customer-status-and-cooperation/customs-customer',
      'https://largestcompanies.com/company/DHL-Global-Forwarding-Finland-Oy-128369'
    ],
    featured: false
  },
  {
    slug: 'beweship-vantaa',
    name: 'Oy Beweship Ab',
    company: 'Oy Beweship Ab',
    address: 'Nuolikuja 8',
    city: 'Vantaa',
    postcode: '01740',
    region: 'Uusimaa',
    country: 'Finland',
    phone: '+358 20 7857500',
    website: 'https://beweship.com',
    services: 'Independent Finnish freight forwarder founded in 1957, with branches in Turku, Vaasa, Oulu, Vaalimaa and HaminaKotka, offering air, sea and road freight forwarding and customs clearance. A Customs+ customer of Finnish Customs, a status that requires AEO authorisation; the specific AEO tier is not published.',
    specialisms: ['air-freight', 'sea-freight', 'road-freight', 'customs-clearance'],
    modes: ['Air freight', 'Sea freight', 'Road freight', 'Customs clearance'],
    aeoTypes: [],
    checked,
    sources: [
      'https://tulli.fi/businesses/customer-status-and-cooperation/customs-customer',
      'https://beweship.com/about'
    ],
    featured: false
  }
];

const existingSlugs = new Set(existing.map(e => e.slug));
const existingNames = new Set(existing.map(e => e.name.toLowerCase()));

const toAdd = [];
for (const entry of newEntries) {
  if (existingSlugs.has(entry.slug)) {
    console.log(`Skipping (slug collision): ${entry.slug}`);
    continue;
  }
  if (existingNames.has(entry.name.toLowerCase())) {
    console.log(`Skipping (name collision): ${entry.name}`);
    continue;
  }
  toAdd.push(entry);
}

console.log(`Adding ${toAdd.length} of ${newEntries.length} new entries.`);

const merged = [...existing, ...toAdd].sort((a, b) => a.name.localeCompare(b.name));
writeFileSync(path, JSON.stringify(merged, null, 2) + '\n');
console.log(`Total entries now: ${merged.length}`);
