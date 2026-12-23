import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataPath = path.join(__dirname, '../src/data/forwarders.json');
const existing = JSON.parse(readFileSync(dataPath, 'utf8'));

const checked = '2026-12-23';

// EU Commission AEO database (DG TAXUD) — the authoritative, EU-wide, live register of
// all Authorised Economic Operators in the EU, queried by country + holder-name wildcard.
// Base tool: https://ec.europa.eu/taxation_customs/dds2/eos/aeo_consultation.jsp
function euSource(country, name) {
  return `https://ec.europa.eu/taxation_customs/dds2/eos/aeo_consultation.jsp?Lang=en&holderName=${encodeURIComponent('%' + name + '%')}&aeoCountry=${country}&certificatesTypes=AEOC&certificatesTypes=AEOF&certificatesTypes=AEOS&Expand=true&offset=1&showRecordsCount=0`;
}

const AEO_LABEL = {
  AEOC: 'AEOC (Customs simplifications)',
  AEOF: 'AEOF (Customs simplifications/Security and safety)',
  AEOS: 'AEOS (Security and safety)',
};

function mk({ name, company, country, region, type, date, source, services, specialisms, modes }) {
  const aeoSentence = `Holds ${AEO_LABEL[type]} status, effective ${date}, per the European Commission's EU-wide AEO database.`;
  return {
    slug: name.toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
    name,
    company: company || name,
    address: '',
    city: '',
    postcode: '',
    region,
    country,
    phone: '',
    website: '',
    services: `${services} ${aeoSentence}`,
    specialisms: specialisms || [],
    modes: modes || ['customs declarations'],
    aeoTypes: [type],
    checked,
    sources: [source],
    featured: false,
  };
}

const BE = (n, type, date, services) => mk({ name: n, country: 'Belgium', region: 'Belgium', type, date, source: euSource('BE', 'forward'), services, specialisms: ['customs-clearance'] });
const SE = (n, type, date, services) => mk({ name: n, country: 'Sweden', region: 'Sweden', type, date, source: euSource('SE', 'forward'), services, specialisms: ['customs-clearance'] });
const DK = (n, type, date, services) => mk({ name: n, country: 'Denmark', region: 'Denmark', type, date, source: euSource('DK', 'forward'), services, specialisms: ['customs-clearance'] });
const PLf = (n, type, date, services) => mk({ name: n, country: 'Poland', region: 'Poland', type, date, source: euSource('PL', 'forward'), services, specialisms: ['customs-clearance'] });
const PLs = (n, type, date, services) => mk({ name: n, country: 'Poland', region: 'Poland', type, date, source: euSource('PL', 'sped'), services, specialisms: ['customs-clearance'] });
const IE = (n, type, date, services) => mk({ name: n, country: 'Ireland', region: 'Ireland', type, date, source: euSource('IE', 'forward'), services, specialisms: ['customs-clearance'] });
const PT = (n, type, date, services) => mk({ name: n, country: 'Portugal', region: 'Portugal', type, date, source: euSource('PT', 'log'), services, specialisms: ['customs-clearance'] });
const AT = (n, type, date, services) => mk({ name: n, country: 'Austria', region: 'Austria', type, date, source: euSource('AT', 'sped'), services, specialisms: ['customs-clearance'] });
const CZ = (n, type, date, services) => mk({ name: n, country: 'Czechia', region: 'Czechia', type, date, source: euSource('CZ', 'sped'), services, specialisms: ['customs-clearance'] });
const ES = (n, type, date, services) => mk({ name: n, country: 'Spain', region: 'Spain', type, date, source: euSource('ES', 'transit'), services, specialisms: ['customs-clearance'] });

const svc = 'Customs agency / freight forwarder listed in the EU Commission AEO database.';

const newEntries = [
  // Belgium (10)
  BE('Antwerp Forwarding & Customs Services', 'AEOC', '19/09/2014', svc),
  BE('Antwerp Shipping and Forwarding Company', 'AEOF', '28/03/2018', svc),
  BE('Belgian Fruit Forwarding Company', 'AEOF', '17/05/2012', 'Perishables-focused forwarder and customs agent.'),
  BE('DHL Global Forwarding (Belgium)', 'AEOF', '26/12/2012', svc),
  BE('EV Cargo Global Forwarding (Belgium)', 'AEOS', '27/06/2021', svc),
  BE('Gosselin Forwarding Services', 'AEOF', '17/03/2019', svc),
  BE('JAS Forwarding Worldwide (Belgium)', 'AEOF', '16/06/2015', svc),
  BE('Mainfreight Forwarding Belgium', 'AEOF', '31/08/2023', svc),
  BE('Sealogis Freight Forwarding Belgium', 'AEOF', '29/10/2016', svc),
  BE('Transuniverse Forwarding', 'AEOC', '26/10/2015', svc),

  // Sweden (3) + Denmark (1)
  SE('DHL Global Forwarding (Sweden)', 'AEOF', '28/05/2009', svc),
  SE('TSG Forwarding AB', 'AEOC', '21/04/2009', svc),
  SE('Toll Global Forwarding AB', 'AEOF', '30/12/2010', svc),
  DK('DHL Global Forwarding (Denmark)', 'AEOF', '25/10/2018', svc),

  // Poland — forward (4)
  PLf("'Alfa Forwarding' Sp. z o.o.", 'AEOS', '13/05/2016', svc),
  PLf('DHL Global Forwarding Poland Sp. z o.o.', 'AEOF', '18/11/2008', svc),
  PLf('Euro Forwarding and Shipping Agency Sp. z o.o.', 'AEOC', '30/01/2017', svc),
  PLf('EV Cargo Global Forwarding (Poland)', 'AEOC', '03/12/2018', svc),

  // Poland — sped (16)
  PLs('ANNSPED Agencja Celna', 'AEOC', '04/01/2012', svc),
  PLs('Polsped-Gerlach Sp. z o.o.', 'AEOC', '18/02/2010', svc),
  PLs('Sped-Trans Spółka Cywilna', 'AEOC', '28/08/2013', svc),
  PLs('Spedrapid Sp. z o.o.', 'AEOC', '07/10/2019', svc),
  PLs('T.S. Transped Sp. z o.o.', 'AEOC', '16/05/2011', svc),
  PLs('Trans-Marine Spedycja Międzynarodowa i Agencja Celna Sp. z o.o.', 'AEOC', '11/02/2011', svc),
  PLs('Beskid-Sped Spółka Jawna', 'AEOC', '11/07/2014', svc),
  PLs('Omega Pilzno International Transport & Spedition Godawski & Godawski Sp. z o.o.', 'AEOC', '23/11/2012', svc),
  PLs('Terramar Spedycja Międzynarodowa Sp. z o.o.', 'AEOF', '16/04/2009', svc),
  PLs('Agencja Celna i Spedycja Merkuriusz Sp. z o.o.', 'AEOC', '28/05/2010', svc),
  PLs('Biuro Spedycji Międzynarodowej Polbod Sp. z o.o.', 'AEOC', '16/02/2010', svc),
  PLs('Biuro Spedycji Tar-Sped Jan Oleksy', 'AEOF', '09/11/2011', svc),
  PLs('C.Hartwig Szczecin Spedytorzy Międzynarodowi Sp. z o.o.', 'AEOF', '28/10/2009', svc),
  PLs('Carbo-Sped Sp. z o.o.', 'AEOC', '08/09/2011', svc),
  PLs('Cargosped Terminal Braniewo Sp. z o.o.', 'AEOC', '15/11/2012', svc),
  PLs('Euro-Sped-Service Sp. z o.o.', 'AEOC', '08/10/2012', svc),

  // Ireland (6)
  IE('Advantage Forwarding Limited', 'AEOC', '12/08/2020', svc),
  IE('DHL Global Forwarding Ireland Ltd.', 'AEOF', '27/10/2009', svc),
  IE('Eastway Global Forwarding Limited', 'AEOF', '20/05/2017', svc),
  IE('Hecny Forwarding (Ireland) Limited', 'AEOC', '17/11/2021', svc),
  IE('KRL Forwarding Ireland Limited', 'AEOF', '22/04/2019', svc),
  IE('XPO Global Forwarding Ireland Ltd', 'AEOC', '06/04/2023', svc),

  // Portugal (11)
  PT('Dachser Portugal Air and Sea Logistics, S.A.', 'AEOF', '28/03/2018', svc),
  PT('ETE - Logística, S.A.', 'AEOC', '23/08/2020', svc),
  PT('Ibero Logística e Trânsitos Lda', 'AEOS', '23/06/2018', svc),
  PT('In Chain Logistics Lda', 'AEOF', '21/02/2018', svc),
  PT('Jomatir - Logistics, S.A.', 'AEOC', '18/01/2021', svc),
  PT('Justlog - Agentes Transitários Lda', 'AEOF', '11/07/2018', svc),
  PT('K-LOG, Logística, S.A.', 'AEOF', '03/11/2020', svc),
  PT('Maersk Logistics & Services Portugal, Lda', 'AEOC', '02/06/2024', svc),
  PT('Mind4Logistics - Consolidação e Logística Lda', 'AEOF', '03/10/2023', svc),
  PT('MPL Portugal Logistics, Lda', 'AEOS', '27/11/2017', svc),
  PT('Multicargo - Transportes e Logística Lda', 'AEOF', '29/08/2018', svc),

  // Austria (20)
  AT('A. Ferstl Speditionsgesellschaft m.b.H.', 'AEOC', '05/08/2009', svc),
  AT('ALLSTA Express Spedition GmbH', 'AEOC', '04/04/2021', svc),
  AT('AM Zoll-Service, Spedition GmbH', 'AEOF', '02/12/2011', svc),
  AT('ATILLA Spedition GmbH', 'AEOC', '23/10/2023', svc),
  AT('BTG Spedition und Logistik GmbH', 'AEOF', '23/10/2016', svc),
  AT('Condor Speditions- und Transportgesellschaft m.b.H. & Co.', 'AEOF', '08/05/2014', svc),
  AT('Drautrans Speditions- und Transportgesellschaft mbH', 'AEOC', '03/05/2025', svc),
  AT('Expeditors Speditionsgesellschaft m.b.H. (Austria)', 'AEOF', '16/01/2018', svc),
  AT('Falcon Airfreight Speditionsgesellschaft m.b.H.', 'AEOF', '28/01/2019', svc),
  AT('G. Englmayer Spedition GmbH', 'AEOF', '22/05/2009', svc),
  AT('IBC Internationale Spedition GmbH', 'AEOF', '16/12/2009', svc),
  AT('Johann Huber Spedition und Transportgesellschaft m.b.H.', 'AEOC', '21/12/2010', svc),
  AT('Josef Lex & Co. Internationale Speditions- und Lagerhausgesellschaft m.b.H.', 'AEOC', '14/08/2009', svc),
  AT('Kunsttrans Spedition GmbH', 'AEOF', '10/05/2016', svc),
  AT('LOGSPED Speditionsgesellschaft m.b.H.', 'AEOC', '09/01/2018', svc),
  AT('MHM Internationale Speditionsgesellschaft m.b.H.', 'AEOF', '10/12/2018', svc),
  AT('MSG Speditionsgesellschaft m.b.H.', 'AEOC', '09/07/2008', svc),
  AT('MUNDUS Spedition Ges.m.b.H.', 'AEOC', '05/07/2016', svc),
  AT('ONTIME Logistics Speditions GmbH', 'AEOS', '14/11/2020', svc),
  AT('Quick Cargo Service (Austria) Spedition GmbH', 'AEOF', '02/05/2016', svc),

  // Czechia (6)
  CZ('Nieten Internationale Spedition, s.r.o.', 'AEOC', '07/08/2017', svc),
  CZ('SPED-GARANT s.r.o.', 'AEOC', '07/04/2015', svc),
  CZ('Spedition Feico, spol. s r.o.', 'AEOC', '04/01/2018', svc),
  CZ('Slemr Spedition s.r.o.', 'AEOC', '18/06/2016', svc),
  CZ('Spedman Global Logistics a.s.', 'AEOC', '30/11/2011', svc),
  CZ('Wolfsped s.r.o.', 'AEOC', '02/11/2015', svc),

  // Spain (25)
  ES('Aarus Aduanas & Tránsitos, SL', 'AEOC', '08/06/2015', svc),
  ES('Aduanas y Tránsitos Luis Felipe Suárez SL', 'AEOC', '21/07/2018', svc),
  ES('Aduanas y Tránsitos Valira, SL', 'AEOC', '26/12/2011', svc),
  ES('Agencia Transitaria del Nalón SLU', 'AEOC', '11/09/2012', svc),
  ES('Al-Va Tránsitos y Aduanas, SL', 'AEOC', '31/10/2017', svc),
  ES('Algetransit, S.L.', 'AEOC', '28/01/2017', svc),
  ES('Asesores de Aduanas y Transitarios SL', 'AEOC', '29/08/2021', svc),
  ES('ASO Tránsitos y Despachos SL', 'AEOC', '19/12/2025', svc),
  ES('Consignaciones Tránsitos y Transportes Internacionales SA', 'AEOC', '24/06/2010', svc),
  ES('Delta Transitario, SA', 'AEOC', '06/06/2013', svc),
  ES('Garpez Transitarios SL', 'AEOF', '25/12/2019', svc),
  ES('Grupalia Tránsitos SL', 'AEOS', '09/08/2013', svc),
  ES('Ibertransit Worldwide Logistics SLU', 'AEOF', '15/12/2024', svc),
  ES('Intertransit SA', 'AEOF', '10/02/2026', svc),
  ES('Lantimar Aduanas y Tránsitos, SL', 'AEOC', '24/05/2012', svc),
  ES('Manipulaciones Portuarias Grupajes y Tránsitos SA', 'AEOF', '14/10/2013', svc),
  ES('Metransit Group, S.L.', 'AEOC', '25/03/2026', svc),
  ES('Novocargo Transitarios S.A.U.', 'AEOF', '28/05/2012', svc),
  ES('Omnium Transitarios SL', 'AEOC', '01/10/2012', svc),
  ES('Procoex Transitarios SA', 'AEOF', '18/06/2016', svc),
  ES('Rocas Transitarios SL', 'AEOC', '10/07/2022', svc),
  ES('Sertransit, S.L.', 'AEOC', '01/07/2019', svc),
  ES('Silvertrans Tránsitos y Aduanas SA', 'AEOC', '11/09/2013', svc),
  ES('Tacisa Transitaria, S.L.', 'AEOC', '01/02/2011', svc),
  ES('Trans Ocean Transits SL', 'AEOC', '14/08/2021', svc),
];

const existingSlugs = new Set(existing.map(e => e.slug));
const existingNames = new Set(existing.map(e => e.name.toLowerCase()));

let added = 0;
const skipped = [];
for (const entry of newEntries) {
  if (existingSlugs.has(entry.slug) || existingNames.has(entry.name.toLowerCase())) {
    skipped.push(entry.name);
    continue;
  }
  existing.push(entry);
  existingSlugs.add(entry.slug);
  existingNames.add(entry.name.toLowerCase());
  added++;
}

existing.sort((a, b) => a.name.localeCompare(b.name));
writeFileSync(dataPath, JSON.stringify(existing, null, 2) + '\n');

console.log(`Added ${added} new entries. Total: ${existing.length}.`);
if (skipped.length) console.log('Skipped (collision):', skipped.join(', '));
