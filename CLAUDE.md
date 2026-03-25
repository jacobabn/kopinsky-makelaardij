# Kopinsky Makelaardij — Project Identity

## Company
- **Name**: Kopinsky Makelaardij
- **City**: Monnickendam
- **Original Website**: https://www.kopinskymakelaardij.nl
- **Phone**: +31 (0) 643 019 075
- **Email**: rick@kopinskymakelaardij.nl
- **Address**: Trintel 70, Monnickendam
- **Tagline**: Dé Makelaar in Waterland

## Design System
- **Color Scheme**: classic/corporate with Divi theme, clean layout, white background, blue accent color, professional but slightly dated design with partner logos and property listing grid (custom-brand)
  - Primary: #2ea3f2 — nav, headings, buttons, dark sections
  - Secondary: #333333 — accents, highlights, CTAs
  - Accent: #2ea3f2 — links, icons, hover states
  - Background: #ffffff
  - Text: #666666 (body text on background)
  - On-Primary: #1a1a2e (text on primary bg)
  - On-Secondary: #ffffff (text on secondary bg)
- **Layout**: magazine — Editorial layout, mixed column widths, featured sections, storytelling flow
- **Typography**: Friendly professional
  - Headings: DM Sans (font-heading)
  - Body: Merriweather (font-body)

## Color Accessibility (WCAG 2.1 AA)
- Body text (text-text) on background: contrast ≥ 4.5:1 ✓
- Buttons: text-on-primary on bg-primary (white on dark) ✓
- Hero text: text-white on bg-primary/80 overlay ✓
- Links: text-primary underlined on bg-background ✓
- Footer: text-on-primary on bg-primary ✓

## Pages
| Route | Page |
|-------|------|
| / | Home |
| /over-ons | Over Ons |
| /diensten | Diensten |
| /werkgebied | Werkgebied |
| /contact | Contact |

## SEO
- **Title Format**: {Paginanaam} | Makelaar Monnickendam & Waterland | Kopinsky Makelaardij
- **Primary Keywords**: makelaar Monnickendam, makelaardij Monnickendam, huis verkopen Monnickendam, woning kopen Monnickendam, makelaar Waterland
- **Local Keywords**: NVM makelaar Monnickendam, VBO makelaar Monnickendam, gratis waardebepaling Monnickendam, woningwaarde Monnickendam, makelaar Landsmeer, makelaar Amsterdam-Noord, aankoopmakelaar Waterland, huis taxeren Monnickendam
- **Schema.org**: LocalBusiness + WebSite + BreadcrumbList in layout.tsx

## Build Concept
A Waterland-inspired editorial storytelling site that positions Kopinsky as the authentic local expert, using a canal-blue and warm terracotta palette with a magazine-style layout featuring rich neighborhood narratives and immersive photography of Monnickendam's historic waterfront character.

## Images
- 10 photos + 8 icons downloaded from original site
- All stored in /public/images/
- Use src="/images/filename" paths — never external URLs

## Development
npm install
npm run dev    # http://localhost:3000
npm run build  # Production build

## Deployment
- **GitHub**: https://github.com/jacobabn/kopinsky-makelaardij
- **Live**: https://kopinsky-makelaardij.abn.company
- **Built by**: A Brand New Company (ABN)
- **Built at**: 2026-03-25T23:48:51.971Z

## Rules
1. NEVER change the color scheme — use only the colors defined above
2. NEVER change the typography — use only font-heading and font-body
3. ALL text must meet WCAG 2.1 AA contrast (4.5:1 for normal, 3:1 for large)
4. ALL internal links must go to one of the 5 defined routes
5. ALL images use local /images/ paths — never external URLs
6. Layout.tsx provides header + footer — page files must NOT duplicate them
7. Every inner page starts with a breadcrumb navigation
