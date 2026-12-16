# Project rules

- Contact details (phone, WhatsApp, email, hours, location) come from `src/lib/contact.ts`; never hard-code them in a page. Why: one edit changes the whole site.
- Old addresses redirect through the `redirects` map in `src/App.tsx` (client-side `<Navigate replace>`). Why: the hosting has no server-side 301s. Each destination page sets its own canonical with Helmet; `index.html` carries no canonical.
- Fonts load from `index.html` in weights 400, 500 and 700 only. Why: bold titles, regular text, and medium for header links and phone; other weights fall back to these.
- Orange (`fire` colour, `fire` button variant, `FireSafetyBlock`) is only for fire risk assessment and Solent Check content. Why: it marks the cross-sell as its own thing.
- The Elmhurst badge is rendered only by `src/pages/ResidentialEPCLymington.tsx`; shared sections must not include it.
- Structured data lives only in `index.html`; pages never add JSON-LD through Helmet. Why: the owner wants one block for Google to read.
- Shared commercial FAQ items are exported as `faqs` from `src/components/home/FAQSection.tsx`, and the fire accreditation labels as `accreditations` from `src/components/FireSafetyBlock.tsx`. Why: other pages reuse the same wording.
- Town-page shared wording stays in the `LocationPage` template; only the town name, region, intro, reason descriptions and areasCovered list vary in its data. Why: 18 commercial pages stay consistent without identical local introductions.
- The header shows five main links on desktop (from 1100px); Residential and Contact appear only in the mobile menu and footer. Why: the owner wants a short commercial-led menu.
