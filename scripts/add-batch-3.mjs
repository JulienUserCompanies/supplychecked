import fs from 'node:fs';

const path = new URL('../src/data/forwarders.json', import.meta.url);
const existing = JSON.parse(fs.readFileSync(path, 'utf8'));

const checked = '2026-12-21';

// Batch 3: deliberately weighted toward genuinely non-EU/UK countries
// (Switzerland, Norway) to start closing the gap behind the site's
// "global" positioning, which until now was 100% UK/EU coverage.
const entries = [
  {
    slug: 'bertschi-ag-durrenasch',
    name: 'Bertschi AG',
    company: 'Bertschi AG',
    specialisms: ['customs-clearance', 'road-freight', 'sea-freight', 'warehousing'],
    services:
      'Swiss chemical-logistics group specialising in intermodal tank and silo container transport for liquids and granulates, by road, rail and sea across Europe and beyond, with its own customs operations. Holds Swiss AEO status (mutually recognised with the EU AEO programme); the specific tier is not published in the public Swiss customs register.',
    modes: ['Intermodal tank/silo container transport', 'Road freight', 'Rail freight', 'Sea freight', 'Customs clearance', 'Warehousing'],
    aeoTypes: [],
    address: 'Hutmattstrasse 22',
    city: 'Dürrenäsch',
    region: 'Aargau',
    postcode: '5724',
    country: 'Switzerland',
    phone: '+41 62 767 67 00',
    website: 'https://www.bertschi.com',
    sources: [
      'https://www.bazg.admin.ch/dam/it/sd-web/fJPTNZCnARWE/AEO-Firmen-Liste-internet%20-%20Stand_2026_05_01%20-alphabetisch.pdf',
      'https://www.bertschi.com/en/location/bertschi-durrenasch-group-headquarters',
    ],
    checked,
    featured: false,
  },
  {
    slug: 'dsv-air-sea-ag-basel',
    name: 'DSV Air & Sea AG',
    company: 'DSV Air & Sea AG (Switzerland)',
    specialisms: ['customs-clearance', 'air-freight', 'sea-freight', 'road-freight', 'warehousing'],
    services:
      'Swiss arm of the global DSV group (formed from the former Panalpina Switzerland business), offering air, sea, road and rail freight, contract logistics and customs clearance from its Basel head office. Holds Swiss AEO status; the specific tier is not published in the public Swiss customs register.',
    modes: ['Air freight', 'Sea freight', 'Road transport', 'Contract logistics', 'Customs clearance'],
    aeoTypes: [],
    address: 'St. Jakobs-Strasse 220',
    city: 'Basel',
    region: 'Basel-Stadt',
    postcode: '4052',
    country: 'Switzerland',
    phone: '+41 61 226 11 11',
    website: 'https://www.dsv.com/en/countries/switzerland/dsv-in-switzerland',
    sources: [
      'https://www.bazg.admin.ch/dam/it/sd-web/fJPTNZCnARWE/AEO-Firmen-Liste-internet%20-%20Stand_2026_05_01%20-alphabetisch.pdf',
      'https://www.dsv.com/en/countries/europe/switzerland/basel/dsv-chbsl010',
    ],
    checked,
    featured: false,
  },
  {
    slug: 'fracht-ag-basel',
    name: 'Fracht AG',
    company: 'Fracht AG',
    specialisms: ['customs-clearance', 'sea-freight', 'air-freight', 'road-freight'],
    services:
      'Basel-headquartered independent freight forwarder (Fracht Group), operating as an NVOCC and general forwarder across air and sea freight, rail, trucking and project cargo, with customs clearance and blockchain-based documentation. Holds Swiss AEO status; the specific tier is not published in the public Swiss customs register.',
    modes: ['Air freight', 'Sea freight (NVOCC)', 'Rail freight', 'Road freight', 'Project cargo', 'Customs clearance'],
    aeoTypes: [],
    address: 'Birsigstrasse 79',
    city: 'Basel',
    region: 'Basel-Stadt',
    postcode: '4002',
    country: 'Switzerland',
    phone: '+41 61 287 98 00',
    website: 'https://www.fracht.com',
    sources: [
      'https://www.bazg.admin.ch/dam/it/sd-web/fJPTNZCnARWE/AEO-Firmen-Liste-internet%20-%20Stand_2026_05_01%20-alphabetisch.pdf',
      'https://www.fracht.com',
    ],
    checked,
    featured: false,
  },
  {
    slug: 'gebruder-weiss-ag-altenrhein',
    name: 'Gebrüder Weiss',
    company: 'Gebrüder Weiss AG',
    specialisms: ['customs-clearance', 'air-freight', 'sea-freight', 'road-freight', 'warehousing'],
    services:
      'Swiss arm of the Austrian-founded Gebrüder Weiss logistics group, offering air, sea and road freight, logistics terminals and customs clearance from its Altenrhein site near the Austrian and German borders. Holds Swiss AEO status; the specific tier is not published in the public Swiss customs register.',
    modes: ['Air freight', 'Sea freight', 'Road freight', 'Logistics terminals', 'Customs clearance'],
    aeoTypes: [],
    address: 'Werftstrasse 1',
    city: 'Altenrhein',
    region: 'St. Gallen',
    postcode: '9423',
    country: 'Switzerland',
    phone: '+41 58 458 55 55',
    website: 'https://www.gw-world.com',
    sources: [
      'https://www.bazg.admin.ch/dam/it/sd-web/fJPTNZCnARWE/AEO-Firmen-Liste-internet%20-%20Stand_2026_05_01%20-alphabetisch.pdf',
      'https://www.gw-world.com/fileadmin/Country_Documents/CH_documents/Information__fuer_Kunden_gem_Art_19_DSG_-_Schweiz_final.pdf',
    ],
    checked,
    featured: false,
  },
  {
    slug: 'rhenus-logistics-ag-basel',
    name: 'Rhenus Logistics',
    company: 'Rhenus Logistics AG',
    specialisms: ['customs-clearance', 'road-freight', 'sea-freight', 'air-freight', 'warehousing'],
    services:
      'Swiss arm of the Rhenus Group, a worldwide logistics provider, offering freight forwarding, logistics and customs advisory from its Basel office, alongside archiving, mobile data destruction and warehouse rental. Holds Swiss AEO status; the specific tier is not published in the public Swiss customs register.',
    modes: ['Road freight', 'Sea freight', 'Air freight', 'Warehousing', 'Customs advisory'],
    aeoTypes: [],
    address: 'Wiesendamm 4',
    city: 'Basel',
    region: 'Basel-Stadt',
    postcode: '4057',
    country: 'Switzerland',
    phone: '+41 61 639 37 37',
    website: 'https://www.rhenus.group',
    sources: [
      'https://www.bazg.admin.ch/dam/it/sd-web/fJPTNZCnARWE/AEO-Firmen-Liste-internet%20-%20Stand_2026_05_01%20-alphabetisch.pdf',
      'https://search.ch/tel/basel/wiesendamm-4/rhenus-logistics-ag.en.html',
    ],
    checked,
    featured: false,
  },
  {
    slug: 'bring-intermodal-as-jaren',
    name: 'Bring Intermodal',
    company: 'Bring Intermodal AS',
    specialisms: ['customs-clearance', 'road-freight', 'warehousing'],
    services:
      'Part of the Posten Bring group, offering intermodal and road logistics, parcel, mail and warehousing solutions across Norway and internationally. Holds AEOS (security and safety) status from Norwegian Customs.',
    modes: ['Intermodal transport', 'Road freight', 'Warehousing', 'Customs clearance'],
    aeoTypes: ['AEOS'],
    address: 'Gjefsenmyrvegen 5',
    city: 'Jaren',
    region: 'Innlandet',
    postcode: '2770',
    country: 'Norway',
    phone: '+47 22 03 00 00',
    website: 'https://www.bring.no',
    sources: [
      'https://toll.no/files/b8a31938ecd63f8c814661dbfcf2807cc7ff4380.pdf',
      'https://virksomhet.brreg.no/en/oppslag/enheter/862259092',
    ],
    checked,
    featured: false,
  },
  {
    slug: 'freja-transport-logistics-as-langhus',
    name: 'FREJA Transport & Logistics',
    company: 'FREJA Transport & Logistics AS',
    specialisms: ['customs-clearance', 'road-freight', 'warehousing'],
    services:
      'Norwegian arm of the Danish-founded FREJA group, offering road freight and logistics to and from Norway and across more than 50 countries, with regional offices including Ålesund. Holds AEOS (security and safety) status from Norwegian Customs.',
    modes: ['Road freight', 'Warehousing', 'Customs clearance'],
    aeoTypes: ['AEOS'],
    address: 'Snipetjernveien 2',
    city: 'Langhus',
    region: 'Viken',
    postcode: '1405',
    country: 'Norway',
    phone: '+47 22 07 50 00',
    website: 'https://no.freja.com',
    sources: [
      'https://toll.no/files/04d53ab96aa7a7dcc29314ae2c4f92c93588c7b3.pdf',
      'https://www.topograph.co/companies/no/freja-transport-logistics-as-927908492',
    ],
    checked,
    featured: false,
  },
  {
    slug: 'gls-austria-ansfelden',
    name: 'GLS Austria',
    company: 'General Logistics Systems Austria GmbH',
    specialisms: ['customs-clearance', 'road-freight'],
    services:
      'Austrian national parcel and express carrier (part of the GLS Group), registered with Austrian customs as an Authorised Economic Operator since 2019, enabling faster handling of international consignments including growing export volumes to Switzerland. Holds general Austrian AEO status; the specific tier (C/S/F) is not published in its press materials.',
    modes: ['Parcel and express delivery', 'International shipping', 'Customs clearance'],
    aeoTypes: [],
    address: 'Traunuferstraße 105a',
    city: 'Ansfelden',
    region: 'Upper Austria',
    postcode: '4052',
    country: 'Austria',
    phone: '+43 5 9876 3000',
    website: 'https://gls-group.eu/AT/en/home/',
    sources: [
      'https://api.gls-group.eu/AT/en/newsroom/press-room/press-releases/custom-certification/',
      'https://gls-group.eu/AT/en/corporate-information',
    ],
    checked,
    featured: false,
  },
  {
    slug: 'postnord-tpl-solna',
    name: 'PostNord TPL',
    company: 'PostNord TPL',
    specialisms: ['customs-clearance', 'warehousing'],
    services:
      'Third-party logistics and customs arm of the PostNord group, offering Nordic customs clearance, import and export declarations and preferential-treatment guidance from its Solna head office. Holds both AEOC (customs simplification) and AEOS (security and safety) status.',
    modes: ['Customs clearance', 'Import/export declarations', 'Contract logistics/warehousing'],
    aeoTypes: ['AEOC', 'AEOS'],
    address: 'Terminalvägen 24',
    city: 'Solna',
    region: 'Stockholm',
    postcode: '171 73',
    country: 'Sweden',
    phone: '',
    website: 'https://www.tpl.postnord.com',
    sources: ['https://www.tpl.postnord.com/en/services/customs-services/', 'https://www.tpl.postnord.com/en/contact'],
    checked,
    featured: false,
  },
  {
    slug: 'dfds-copenhagen',
    name: 'DFDS',
    company: 'DFDS A/S',
    specialisms: ['customs-clearance', 'sea-freight', 'road-freight', 'warehousing'],
    services:
      'Danish ferry, freight and logistics group offering customs clearance across its European routes (Belgium, France, Germany, UK, Netherlands, Norway, Sweden and Denmark), with around 250 staff working on customs, plus freight ferry, road transport and warehousing/contract logistics. Many DFDS entities are AEO-certified; the specific tier varies by country and is not published centrally.',
    modes: ['Sea freight (ferry)', 'Road transport', 'Customs clearance', 'Warehousing and contract logistics'],
    aeoTypes: [],
    address: 'Marmorvej 18',
    city: 'Copenhagen Ø',
    region: 'Capital Region',
    postcode: '2100',
    country: 'Denmark',
    phone: '+45 33 42 30 00',
    website: 'https://www.dfds.com',
    sources: ['https://www.dfds.com/en-gb/logistics-solutions/customs-services', 'https://www.dfds.com/en/freight-ferries-and-logistics/offices/denmark'],
    checked,
    featured: false,
  },
  {
    slug: 'seko-logistics-denmark-brondby',
    name: 'SEKO Logistics Denmark',
    company: 'SEKO Logistics Denmark',
    specialisms: ['customs-clearance', 'warehousing'],
    services:
      'Nordic-gateway office of the global SEKO Logistics network, providing customs brokerage, import/export trade services and pick-up and delivery across Scandinavia and Europe from its Brøndby warehouse near Copenhagen. Holds AEO status for both customs formalities and security.',
    modes: ['Customs brokerage', 'Import/export trade services', 'Warehousing'],
    aeoTypes: ['AEOC', 'AEOS'],
    address: 'Kirkebjerg Parkvej 9, 1st Floor',
    city: 'Brøndby',
    region: 'Capital Region',
    postcode: 'DK-2605',
    country: 'Denmark',
    phone: '+45 63 23 23 23',
    website: 'https://www.sekologistics.com',
    sources: [
      'https://www.sekologistics.com/emea-en/resource-hub/news/seko-logistics-denmark-obtains-aeo-certification-status',
      'https://www.sekologistics.com/apac-en/regions/europe/denmark/seko-logistics-denmark',
    ],
    checked,
    featured: false,
  },
  {
    slug: 'bdo-denmark-copenhagen',
    name: 'BDO Denmark — Customs & International Trade',
    company: 'BDO Statsautoriseret revisionsaktieselskab',
    specialisms: ['customs-clearance'],
    services:
      'Customs advisory practice of BDO Denmark, a leading Danish-owned accounting and advisory firm, offering tariff guidance, customs procedure reviews and international customs cooperation through BDO\'s global network. A customs-only advisory business; no freight modes are claimed. Holds Danish AEO certification; the specific tier is not published on its site.',
    modes: ['Customs advisory', 'Tariff classification guidance', 'Customs procedure review'],
    aeoTypes: [],
    address: 'Havneholmen 29',
    city: 'Copenhagen V',
    region: 'Capital Region',
    postcode: '1561',
    country: 'Denmark',
    phone: '+45 39 15 55 00',
    website: 'https://www.bdo.dk',
    sources: ['https://www.bdo.dk/en-gb/services/tax/customs-1', 'https://dk-www.bdo.global/en-gb/locations/copenhagen'],
    checked,
    featured: false,
  },
  {
    slug: 'cd-cargo-praha',
    name: 'ČD Cargo',
    company: 'ČD Cargo, a.s.',
    specialisms: ['customs-clearance'],
    services:
      'The largest Czech rail freight carrier, providing customs representatives at its operating plants across the Czech Republic who handle customs documents, representation in customs proceedings and simplified-procedure clearance alongside its core rail-freight business. Holds the combined AEO "Simplified Customs Procedures/Safety and Security" certification since September 2009.',
    modes: ['Rail freight', 'Customs representation', 'Simplified customs procedures'],
    aeoTypes: ['AEOC', 'AEOS'],
    address: 'Jankovcova 1569/2c',
    city: 'Praha 7 - Holešovice',
    region: 'Prague',
    postcode: '170 00',
    country: 'Czech Republic',
    phone: '+420 226 066 066',
    website: 'https://www.cdcargo.cz',
    sources: ['https://www.cdcargo.cz/celni-sluzby', 'https://www.cdcargo.cz/iso-system-rizeni-jakosti'],
    checked,
    featured: false,
  },
];

const bySlug = new Map(existing.map((e) => [e.slug, e]));
let added = 0;
for (const entry of entries) {
  if (bySlug.has(entry.slug)) {
    console.log(`skip (slug exists): ${entry.slug}`);
    continue;
  }
  if (existing.some((e) => e.name.toLowerCase() === entry.name.toLowerCase())) {
    console.log(`skip (name exists): ${entry.name}`);
    continue;
  }
  existing.push(entry);
  bySlug.set(entry.slug, entry);
  added++;
}

existing.sort((a, b) => a.name.localeCompare(b.name));
fs.writeFileSync(path, JSON.stringify(existing, null, 2) + '\n');
console.log(`Added ${added} new entries. Total now: ${existing.length}`);
