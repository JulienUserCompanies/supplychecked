// One-shot script to add batch-5 verified forwarder/customs-agent listings.
// Addresses are optional per user instruction for this batch; every entry's
// AEO/customs status is still verified against an official government
// register (Swiss BAZG AEO company list, Norwegian Customs AEOS-holder list,
// Finnish Customs Customs+ customer list) or the company's own primary source.
import { readFileSync, writeFileSync } from 'node:fs';

const path = new URL('../src/data/forwarders.json', import.meta.url);
const existing = JSON.parse(readFileSync(path, 'utf8'));

const checked = '2026-12-23';
const BAZG_SOURCE = 'https://www.bazg.admin.ch/dam/it/sd-web/fJPTNZCnARWE/AEO-Firmen-Liste-internet%20-%20Stand_2026_05_01%20-alphabetisch.pdf';
const CH_NOTE = 'Holds general AEO status; the specific tier is not published by the Federal Office for Customs and Border Security.';

function ch(entry) {
  return {
    region: '',
    country: 'Switzerland',
    phone: '',
    website: '',
    address: '',
    city: '',
    postcode: '',
    specialisms: [],
    modes: [],
    aeoTypes: [],
    checked,
    sources: [BAZG_SOURCE],
    featured: false,
    ...entry
  };
}

const newEntries = [
  // --- Switzerland (BAZG AEO company list) ---
  ch({
    slug: 'als-customs-services-basel',
    name: 'ALS Customs Services AG',
    company: 'ALS Customs Services AG',
    city: 'Basel', region: 'Basel-Stadt',
    website: 'https://www.als-cs.com',
    services: `Swiss branch of the ALS Customs Services group, a customs brokerage specialist operating in 17 countries handling import, export and transit declarations. ${CH_NOTE}`,
    specialisms: ['customs-clearance'],
    modes: ['Customs clearance', 'Fiscal representation']
  }),
  ch({
    slug: 'atm-global-logistics-la-chaux-de-fonds',
    name: 'ATM Global Logistics SA',
    company: 'ATM Global Logistics SA',
    city: 'La Chaux-de-Fonds', region: 'Neuchâtel',
    services: `Neuchâtel-based logistics and freight-forwarding company. ${CH_NOTE}`,
    specialisms: ['road-freight', 'sea-freight', 'customs-clearance'],
    modes: ['Road freight', 'Sea freight', 'Customs clearance']
  }),
  ch({
    slug: 'bkm-customs-consulting-arbon',
    name: 'BKM Customs & Consulting AG',
    company: 'BKM Customs & Consulting AG',
    city: 'Arbon', region: 'Thurgau',
    services: `Thurgau-based customs clearance and consulting specialist. ${CH_NOTE}`,
    specialisms: ['customs-clearance'],
    modes: ['Customs clearance', 'Customs consulting']
  }),
  ch({
    slug: 'bonafide-logistic-basel',
    name: 'BONAFIDE LOGISTIC AG',
    company: 'BONAFIDE LOGISTIC AG',
    city: 'Basel', region: 'Basel-Stadt',
    services: `Basel-based road freight and warehousing logistics provider. ${CH_NOTE}`,
    specialisms: ['road-freight', 'warehousing', 'customs-clearance'],
    modes: ['Road freight', 'Warehousing', 'Customs clearance']
  }),
  ch({
    slug: 'customsized-winterthur',
    name: 'Customsized AG',
    company: 'Customsized AG',
    city: 'Winterthur', region: 'Zurich',
    services: `Winterthur-based customs clearance specialist. ${CH_NOTE}`,
    specialisms: ['customs-clearance'],
    modes: ['Customs clearance']
  }),
  ch({
    slug: 'dhl-express-schweiz-basel',
    name: 'DHL Express (Schweiz) AG',
    company: 'DHL Express (Schweiz) AG',
    city: 'Basel', region: 'Basel-Stadt',
    website: 'https://www.dhl.com/ch-en',
    services: `Swiss arm of DHL Group\u2019s international express and courier network, handling time-critical shipments and related customs clearance. ${CH_NOTE}`,
    specialisms: ['air-freight', 'customs-clearance'],
    modes: ['Express courier', 'Air freight', 'Customs clearance']
  }),
  ch({
    slug: 'dhl-logistics-schweiz-basel',
    name: 'DHL Logistics (Schweiz) AG',
    company: 'DHL Logistics (Schweiz) AG',
    city: 'Basel', region: 'Basel-Stadt',
    website: 'https://www.dhl.com/ch-en',
    services: `Swiss freight and contract-logistics division of DHL Group, handling road freight, warehousing and customs clearance. ${CH_NOTE}`,
    specialisms: ['road-freight', 'warehousing', 'customs-clearance'],
    modes: ['Road freight', 'Warehousing', 'Customs clearance']
  }),
  ch({
    slug: 'go-express-logistics-schweiz-winterthur',
    name: 'GO! Express & Logistics (Schweiz) AG',
    company: 'GO! Express & Logistics (Schweiz) AG',
    city: 'Winterthur', region: 'Zurich',
    services: `Swiss arm of the GO! Express & Logistics courier and logistics network. ${CH_NOTE}`,
    specialisms: ['road-freight', 'air-freight', 'customs-clearance'],
    modes: ['Express courier', 'Road freight', 'Customs clearance']
  }),
  ch({
    slug: 'glob-sped-basel',
    name: 'Glob-Sped AG',
    company: 'Glob-Sped AG',
    city: 'Basel', region: 'Basel-Stadt',
    services: `Basel-based international freight forwarder (Spedition). ${CH_NOTE}`,
    specialisms: ['road-freight', 'sea-freight', 'air-freight', 'customs-clearance'],
    modes: ['Road freight', 'Sea freight', 'Air freight', 'Customs clearance']
  }),
  ch({
    slug: 'karaya-trans-basel',
    name: 'Karaya Trans AG',
    company: 'Karaya Trans AG',
    city: 'Basel', region: 'Basel-Stadt',
    services: `Basel-based road transport company. ${CH_NOTE}`,
    specialisms: ['road-freight'],
    modes: ['Road freight']
  }),
  ch({
    slug: 'schneider-cie-internationale-transporte-basel',
    name: 'Schneider & Cie. AG Internationale Transporte',
    company: 'Schneider & Cie. AG Internationale Transporte',
    city: 'Basel', region: 'Basel-Stadt',
    services: `Basel-based international road transport and forwarding company. ${CH_NOTE}`,
    specialisms: ['road-freight', 'customs-clearance'],
    modes: ['Road freight', 'Customs clearance']
  }),
  ch({
    slug: 'tisa-internationale-transporte-pratteln',
    name: 'TISA Internationale Transporte AG',
    company: 'TISA Internationale Transporte AG',
    city: 'Pratteln', region: 'Basel-Landschaft',
    services: `Pratteln-based international road freight forwarder. ${CH_NOTE}`,
    specialisms: ['road-freight', 'customs-clearance'],
    modes: ['Road freight', 'Customs clearance']
  }),
  ch({
    slug: 'ups-schweiz-munchenstein',
    name: 'UPS United Parcel Service (Schweiz) AG',
    company: 'UPS United Parcel Service (Schweiz) AG',
    city: 'Münchenstein', region: 'Basel-Landschaft',
    website: 'https://www.ups.com/ch',
    services: `Swiss arm of the global express and parcel carrier UPS, handling international courier shipments and customs clearance. ${CH_NOTE}`,
    specialisms: ['air-freight', 'customs-clearance'],
    modes: ['Express courier', 'Air freight', 'Customs clearance']
  }),
  ch({
    slug: 'world-courier-switzerland-plan-les-ouates',
    name: 'World Courier (Switzerland) SA',
    company: 'World Courier (Switzerland) SA',
    city: 'Plan-les-Ouates', region: 'Geneva',
    services: `Specialised time-critical and life-sciences courier, part of the World Courier network, handling urgent pharmaceutical and clinical-trial shipments with related customs clearance. ${CH_NOTE}`,
    specialisms: ['air-freight', 'customs-clearance'],
    modes: ['Time-critical courier', 'Air freight', 'Customs clearance']
  }),
  ch({
    slug: 'zollimpex-pratteln',
    name: 'Zollimpex AG',
    company: 'Zollimpex AG',
    city: 'Pratteln', region: 'Basel-Landschaft',
    services: `Pratteln-based customs import-export agent (company name derives from the German for "customs import-export"). ${CH_NOTE}`,
    specialisms: ['customs-clearance'],
    modes: ['Customs clearance', 'Import/export declarations']
  }),
  ch({
    slug: 'lamprecht-transport-basel',
    name: 'Lamprecht Transport AG',
    company: 'Lamprecht Transport AG',
    address: 'Peter Merian-Strasse 48', city: 'Basel', postcode: '4052', region: 'Basel-Stadt',
    phone: '+41 61 284 74 74',
    website: 'https://www.lamprecht.ch',
    services: `Basel-headquartered logistics partner for national and international road transport, with its own customs clearance facility at the Basel-Weil border crossing. ${CH_NOTE}`,
    specialisms: ['road-freight', 'customs-clearance', 'warehousing'],
    modes: ['Road freight', 'Customs clearance', 'Warehousing']
  }),
  ch({
    slug: 'dsv-logistics-balerna',
    name: 'DSV Logistics SA',
    company: 'DSV Logistics SA',
    city: 'Balerna', region: 'Ticino',
    website: 'https://www.dsv.com',
    services: `Ticino branch of the global transport and logistics group DSV, offering road, warehousing and contract logistics services. ${CH_NOTE}`,
    specialisms: ['road-freight', 'warehousing', 'customs-clearance'],
    modes: ['Road freight', 'Warehousing', 'Contract logistics', 'Customs clearance']
  }),
  ch({
    slug: 'ferrari-expeditions-agno',
    name: 'Ferrari Expéditions SA',
    company: 'Ferrari Expéditions SA',
    city: 'Agno', region: 'Ticino',
    services: `Ticino-based freight forwarder. ${CH_NOTE}`,
    specialisms: ['road-freight', 'customs-clearance'],
    modes: ['Road freight', 'Customs clearance']
  }),
  ch({
    slug: 'transocean-system-transport-chiasso',
    name: 'Transocean System Transport SA',
    company: 'Transocean System Transport SA',
    city: 'Chiasso', region: 'Ticino',
    services: `Chiasso-based ocean freight forwarder, handling international sea freight and related customs clearance. ${CH_NOTE}`,
    specialisms: ['sea-freight', 'customs-clearance'],
    modes: ['Sea freight', 'Customs clearance']
  }),
  ch({
    slug: 'swiss-expo-logistics-winterthur',
    name: 'SWISS EXPO LOGISTICS AG',
    company: 'SWISS EXPO LOGISTICS AG',
    city: 'Winterthur', region: 'Zurich',
    services: `Winterthur-based logistics provider specialising in exhibition and trade-fair freight, with warehousing and multimodal transport. ${CH_NOTE}`,
    specialisms: ['road-freight', 'air-freight', 'warehousing'],
    modes: ['Road freight', 'Air freight', 'Warehousing', 'Exhibition freight']
  }),
  ch({
    slug: 'general-transport-basel',
    name: 'General Transport AG',
    company: 'General Transport AG',
    city: 'Basel', region: 'Basel-Stadt',
    services: `Basel-based road transport company. ${CH_NOTE}`,
    specialisms: ['road-freight'],
    modes: ['Road freight']
  }),
  ch({
    slug: 'intralog-overseas-kloten',
    name: 'InTraLog Overseas AG',
    company: 'InTraLog Overseas AG',
    city: 'Kloten', region: 'Zurich',
    services: `Kloten-based (Zurich Airport area) international sea and air freight forwarder. ${CH_NOTE}`,
    specialisms: ['sea-freight', 'air-freight', 'customs-clearance'],
    modes: ['Sea freight', 'Air freight', 'Customs clearance']
  }),
  ch({
    slug: 'natco-internationale-transporte-rumlang',
    name: 'Natco AG Internationale Transporte',
    company: 'Natco AG Internationale Transporte',
    city: 'Rümlang', region: 'Zurich',
    services: `Zurich-area international road freight forwarder. ${CH_NOTE}`,
    specialisms: ['road-freight', 'customs-clearance'],
    modes: ['Road freight', 'Customs clearance']
  }),
  ch({
    slug: 'qcs-quick-cargo-service-allschwil',
    name: 'QCS-Quick Cargo Service AG',
    company: 'QCS-Quick Cargo Service AG',
    city: 'Allschwil', region: 'Basel-Landschaft',
    services: `Basel-area air and sea cargo forwarder. ${CH_NOTE}`,
    specialisms: ['air-freight', 'sea-freight', 'customs-clearance'],
    modes: ['Air freight', 'Sea freight', 'Customs clearance']
  }),
  ch({
    slug: 'spedimar-chiasso',
    name: 'Spedimar Sagl',
    company: 'Spedimar Sagl',
    city: 'Chiasso', region: 'Ticino',
    services: `Chiasso-based maritime freight forwarder (name derives from the Italian "spedizioni marittime"). ${CH_NOTE}`,
    specialisms: ['sea-freight', 'customs-clearance'],
    modes: ['Sea freight', 'Customs clearance']
  }),
  ch({
    slug: 'vector-logistics-pratteln',
    name: 'Vector Logistics AG',
    company: 'Vector Logistics AG',
    city: 'Pratteln', region: 'Basel-Landschaft',
    services: `Pratteln-based road freight and warehousing logistics provider. ${CH_NOTE}`,
    specialisms: ['road-freight', 'warehousing'],
    modes: ['Road freight', 'Warehousing']
  }),
  ch({
    slug: 'lamprecht-pharma-logistics-pratteln',
    name: 'Lamprecht Pharma Logistics AG',
    company: 'Lamprecht Pharma Logistics AG',
    city: 'Pratteln', region: 'Basel-Landschaft',
    website: 'https://www.lamprecht.ch',
    services: `Pharmaceutical-logistics arm of the Lamprecht group, offering temperature-controlled warehousing and transport with customs clearance for healthcare shipments. ${CH_NOTE}`,
    specialisms: ['warehousing', 'road-freight', 'customs-clearance'],
    modes: ['Warehousing', 'Road freight', 'Air freight', 'Customs clearance']
  }),

  // --- Norway (Norwegian Customs / toll.no AEOS-holder list) ---
  {
    slug: 'norsk-trailer-express-oslo',
    name: 'Norsk Trailer Express AS',
    company: 'Norsk Trailer Express AS',
    address: 'Verkseier Furulunds vei 49', city: 'Oslo', postcode: '0668', region: 'Oslo',
    country: 'Norway',
    phone: '+47 22 80 17 00',
    website: 'https://www.nortrail.no',
    services: 'One of Norway\u2019s largest privately-owned international trailer transport companies, specialising in general cargo and consignments across Europe and the Nordics, with a worldwide agent network for overseas and air freight. Certified AEOS (Authorised Economic Operator \u2013 Security and Safety) by Norwegian Customs.',
    specialisms: ['road-freight', 'customs-clearance'],
    modes: ['Road freight', 'Trailer transport', 'Customs clearance'],
    aeoTypes: ['AEOS'],
    checked,
    sources: [
      'https://www.toll.no/files/65a07a0d476cb8c8b602e2606938c2c118b46fbd.pdf',
      'https://virksomhet.brreg.no/en/oppslag/enheter/921633564'
    ],
    featured: false
  },
  {
    slug: 'maersk-logistics-services-norway-halden',
    name: 'Maersk Logistics & Services Norway AS',
    company: 'Maersk Logistics & Services Norway AS',
    address: 'Isebakkeveien 25', city: 'Halden', postcode: '1788', region: 'Viken',
    country: 'Norway',
    phone: '',
    website: 'https://www.maersk.com',
    services: 'Norwegian logistics and freight-forwarding arm of the global shipping group Maersk, offering sea, air and inland freight transport, warehousing and customs clearance services. Certified AEOS (Authorised Economic Operator \u2013 Security and Safety) by Norwegian Customs.',
    specialisms: ['sea-freight', 'air-freight', 'warehousing', 'customs-clearance'],
    modes: ['Sea freight', 'Air freight', 'Inland transport', 'Warehousing', 'Customs clearance'],
    aeoTypes: ['AEOS'],
    checked,
    sources: [
      'https://www.toll.no/files/65a07a0d476cb8c8b602e2606938c2c118b46fbd.pdf',
      'https://virksomhet.brreg.no/en/oppslag/enheter/962111149'
    ],
    featured: false
  },
  {
    slug: 'ups-norway-oslo',
    name: 'UPS Norway AS',
    company: 'UPS Norway AS',
    address: 'Selma Ellefsens vei 8', city: 'Oslo', postcode: '0581', region: 'Oslo',
    country: 'Norway',
    phone: '',
    website: 'https://www.ups.com/no/en',
    services: 'Norwegian arm of the global express and parcel carrier UPS, handling international courier shipments and customs clearance. Certified AEOS (Authorised Economic Operator \u2013 Security and Safety) by Norwegian Customs.',
    specialisms: ['air-freight', 'customs-clearance'],
    modes: ['Express courier', 'Air freight', 'Customs clearance'],
    aeoTypes: ['AEOS'],
    checked,
    sources: [
      'https://www.toll.no/files/65a07a0d476cb8c8b602e2606938c2c118b46fbd.pdf',
      'https://virksomhet.brreg.no/en/oppslag/enheter/976682157'
    ],
    featured: false
  },

  // --- Finland (Finnish Customs / Tulli Customs+ customer list, requires AEO authorisation) ---
  {
    slug: 'sa-tu-logistics-helsinki',
    name: 'SA-TU Logistics Oy',
    company: 'SA-TU Logistics Oy',
    address: 'Komentosilta 1', city: 'Helsinki', postcode: '00980', region: 'Uusimaa',
    country: 'Finland',
    phone: '+358 29 170 8080',
    website: 'https://www.sa-tu.com',
    services: 'Founded in 1987, historically Finland\u2019s largest privately-owned neutral customs broker, handling LCL/FCL customs clearance, cross-docking and warehousing at Vuosaari Harbour; acquired by Customs Support Group in 2021 and now also operating under the Customs Support name. A Customs+ customer of Finnish Customs, a status that requires AEO authorisation; the specific AEO tier is not published.',
    specialisms: ['customs-clearance', 'warehousing', 'sea-freight'],
    modes: ['Customs clearance', 'Warehousing', 'Sea freight', 'Cross-docking'],
    aeoTypes: [],
    checked,
    sources: [
      'https://tulli.fi/businesses/customer-status-and-cooperation/customs-customer',
      'https://www.customssupport.com/customs-support-expands-european-footprint-nordics-acquisition-sa-tu-logistics-finland/'
    ],
    featured: false
  },
  {
    slug: 'schenker-oy-vantaa',
    name: 'Schenker Oy',
    company: 'Schenker Oy',
    address: 'Tikkurilantie 147', city: 'Vantaa', postcode: '01530', region: 'Uusimaa',
    country: 'Finland',
    phone: '+358 10 5200 00',
    website: 'https://www.dbschenker.com/fi',
    services: 'Finnish subsidiary of the global logistics group DB Schenker, operating the Viinikkala land transport centre near Helsinki-Vantaa Airport and offering road, air, sea and rail freight forwarding with customs clearance. A Customs+ customer of Finnish Customs, a status that requires AEO authorisation; the specific AEO tier is not published.',
    specialisms: ['road-freight', 'sea-freight', 'air-freight', 'warehousing', 'customs-clearance'],
    modes: ['Road freight', 'Sea freight', 'Air freight', 'Rail freight', 'Warehousing', 'Customs clearance'],
    aeoTypes: [],
    checked,
    sources: [
      'https://tulli.fi/businesses/customer-status-and-cooperation/customs-customer',
      'https://www.dbschenker.com/resource/blob/1428004/e63a8c6745cc076291f4adc654206e9f/visitors-arrival-instructions-fi-en--data.pdf'
    ],
    featured: false
  },
  {
    slug: 'dhl-freight-finland-vantaa',
    name: 'DHL Freight (Finland) Oy',
    company: 'DHL Freight (Finland) Oy',
    address: 'Katriinantie 14-16', city: 'Vantaa', postcode: '01530', region: 'Uusimaa',
    country: 'Finland',
    phone: '',
    website: 'https://www.dhl.fi',
    services: 'Finnish road-freight and contract-logistics arm of DHL Group, operating from the same Vantaa site as DHL Global Forwarding and DHL Supply Chain in Finland. A Customs+ customer of Finnish Customs, a status that requires AEO authorisation; the specific AEO tier is not published.',
    specialisms: ['road-freight', 'warehousing', 'customs-clearance'],
    modes: ['Road freight', 'Warehousing', 'Customs clearance'],
    aeoTypes: [],
    checked,
    sources: [
      'https://tulli.fi/businesses/customer-status-and-cooperation/customs-customer',
      'https://www.dhl.com/content/dam/dhl/local/fi/dhl-freight/documents/pdf/dhl-fi-tapa-fsr-certificate.pdf'
    ],
    featured: false
  },
  {
    slug: 'dhl-express-finland-vantaa',
    name: 'DHL Express (Finland) Oy',
    company: 'DHL Express (Finland) Oy',
    address: '', city: 'Vantaa', postcode: '', region: 'Uusimaa',
    country: 'Finland',
    phone: '',
    website: 'https://www.dhl.fi',
    services: 'Finnish arm of DHL Group\u2019s international express and courier network, handling time-critical shipments and related customs clearance. A Customs+ customer of Finnish Customs, a status that requires AEO authorisation; the specific AEO tier is not published.',
    specialisms: ['air-freight', 'customs-clearance'],
    modes: ['Express courier', 'Air freight', 'Customs clearance'],
    aeoTypes: [],
    checked,
    sources: [
      'https://tulli.fi/businesses/customer-status-and-cooperation/customs-customer'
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
