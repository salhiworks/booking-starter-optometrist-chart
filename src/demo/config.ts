import type { DemoConfig } from './engine';
import { SITE } from '../site.config';
import { sitePreset } from '../lib/preset';

/**
 * The public Live Demo's sample business (`npm run dev:demo` / `npm run build:demo`).
 * Only demo builds read this file. Customizing the real website? Leave src/demo/ alone.
 * Sample notes are ordinary scheduling notes: never health, money or other sensitive details.
 */
export const demoConfig: DemoConfig = {
  id: 'optometrist-chart',
  preset: sitePreset,
  business: {
    name: SITE.name,
    timezone: SITE.timezone,
    email: SITE.previewContact.email,
    phone: SITE.previewContact.phone,
    address: SITE.previewContact.address,
  },
  ownerEmail: 'owner@larkandlens.example',
  referencePrefix: 'LL',
  sampleNotes: [
    'I will bring my old pair as well. I like the shape and nothing else about them.',
    'Could we start at the round frames? I have already walked past the window twice.',
    'My son is six and likes to be told what each machine is called.',
  ],
  // The site caches published content under this key (createSiteContentStore's default).
  resetKeys: ['pbe-site-content'],
  customers: [
    { name: 'Iris Halvorsen', email: 'iris.halvorsen@example.com', phone: '(503) 555-0111' },
    { name: 'Desmond Pike', email: 'desmond.pike@example.com', phone: '(503) 555-0134' },
    { name: 'Noor Haddad', email: 'noor.haddad@example.com', phone: '(971) 555-0102' },
    { name: 'Tomas Rivera', email: 'tomas.rivera@example.com', phone: '(503) 555-0157' },
    { name: 'Beth Okonkwo', email: 'beth.okonkwo@example.com', phone: '(503) 555-0169' },
    { name: 'Wen Zhao', email: 'wen.zhao@example.com', phone: '(971) 555-0140' },
    { name: 'Callum Reid', email: 'callum.reid@example.com', phone: '(503) 555-0183' },
    { name: 'Marisol Vega', email: 'marisol.vega@example.com', phone: '(971) 555-0175' },
    { name: 'Henry Aldous', email: 'henry.aldous@example.com', phone: '(503) 555-0192' },
    { name: 'Sunniva Berg', email: 'sunniva.berg@example.com', phone: '(503) 555-0106' },
  ],
};
