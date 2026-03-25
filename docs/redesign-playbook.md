# THV Insurance Website Redesign Playbook

## 1) UX, Content, and Conversion Audit (Current Site)

- Single-page structure is too thin for decision-making insurance journeys.
- Primary actions send users to external Google Forms, creating trust and flow breaks.
- Missing conversion blocks: no value proposition hierarchy, limited proof, and no service comparison.
- Local trust elements are underused (licensed states, office address, support window, and advisor credibility).
- Navigation does not reflect all high-intent pathways (products, service support, career, referrals).

## 2) Brand Direction

### Positioning
THV is a reliable, independent insurance advisor for Texas and Georgia families and businesses.

### Tone
- Professional
- Clear and non-technical
- Friendly, local, and responsive

### Visual Guidance
- Primary color: confidence blue
- Accent color: approachable teal for supporting highlights
- Clean cards, generous spacing, and compact copy blocks
- High contrast CTA buttons and sticky top navigation

## 3) Sitemap and Wireframe

### Implemented Sitemap
- `/index.html` (Home)
- `/about.html` (About Us)
- `/products.html` (All Products)
- `/customer-service.html` (Policyholder Support)
- `/refer-friend.html` (Referral)
- `/become-agent.html` (Independent Agent Recruitment)
- `/careers.html` (Careers)
- `/contact.html` (Contact + Quote Form)

### Homepage Wireframe (Implemented)
1. Hero: headline + dual CTA (`Get a Quote`, `Call`)
2. Trust Bar: licensing, local office, response and support cues
3. Product Grid: six insurance categories
4. Why THV + 3-Step Process
5. Testimonial + FAQ
6. Final CTA band
7. Footer with contact and quick actions

## 4) Design System Foundation

Defined in `assets/css/styles.css`.

### Tokens
- Color tokens (`--primary`, `--accent`, `--border`, `--muted`)
- Radius and shadow tokens
- Consistent container width token

### Components
- Sticky header + CTA nav chip
- Hero cards
- Trust bar cards
- Service cards
- FAQ accordion (`details/summary`)
- Form module with inline success/error messaging
- Responsive mobile bottom CTA bar

### Responsive Rules
- Mobile-first fallback via breakpoint (`max-width: 980px`)
- Grid stacks to one column for readability and tap comfort

## 5) Conversion and SEO Plan

### Conversion
- Native on-site lead forms on Home, Contact, Service, Referral, and Agent pages.
- Required field validation for key lead data.
- Mobile sticky CTA with one-tap `Call` and `Get Quote`.
- Event hook to `window.dataLayer` on successful submission:
  - `event`: `lead_form_submit`
  - `formName`: page-specific form id

### Local SEO
- Homepage title/description rewritten for service + location intent.
- JSON-LD `InsuranceAgency` schema added on Home page.
- Service-specific metadata added to top-level pages.
- Consistent NAP details across Contact and Footer content.

## 6) Next Production Steps

- Connect forms to CRM/email automation endpoint.
- Add real testimonials and carrier logos approved for public display.
- Add dedicated service landing pages for each product for stronger SEO depth.
- Implement GA4 + GTM and dashboarding for form submit and call-click rates.
