import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kopinsky Makelaardij | Makelaar Monnickendam & Waterland",
  description: "Dé Makelaar in Waterland. Kopinsky Makelaardij helpt u met huizen kopen, verkopen en verhuren in Monnickendam, Amsterdam en Waterland.",
  keywords: "makelaar Monnickendam, makelaardij Monnickendam, huis verkopen Monnickendam, woning kopen Monnickendam, makelaar Waterland, makelaar Landsmeer, NVM makelaar, VBO makelaar",
  metadataBase: new URL("https://kopinsky-makelaardij.abn.company"),
  openGraph: {
    title: "Kopinsky Makelaardij | Makelaar Monnickendam & Waterland",
    description: "Dé Makelaar in Waterland. Professionele makelaar voor huizen in Monnickendam, Amsterdam en Waterland.",
    url: "https://kopinsky-makelaardij.abn.company",
    siteName: "Kopinsky Makelaardij",
    locale: "nl_NL",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

function Navigation() {
  return (
    <header className="fixed top-0 left-0 right-0 bg-background/90 backdrop-blur-md shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
          <img
            src="/images/kopinsky-makelaardij-0.jpg"
            alt="Kopinsky Makelaardij"
            className="h-10 w-auto"
            width={40}
            height={40}
          />
          <span className="text-lg font-heading font-bold text-primary hidden sm:inline">Kopinsky</span>
        </Link>

        <nav className="hidden md:flex items-center space-x-8">
          <Link href="/" className="text-text hover:text-primary transition-colors text-sm font-body">
            Home
          </Link>
          <Link href="/over-ons" className="text-text hover:text-primary transition-colors text-sm font-body">
            Over Ons
          </Link>
          <Link href="/diensten" className="text-text hover:text-primary transition-colors text-sm font-body">
            Diensten
          </Link>
          <Link href="/werkgebied" className="text-text hover:text-primary transition-colors text-sm font-body">
            Werkgebied
          </Link>
          <Link href="/contact" className="text-text hover:text-primary transition-colors text-sm font-body">
            Contact
          </Link>
          <Link
            href="/contact"
            className="px-6 py-2 bg-primary text-on-primary rounded-lg hover:bg-primary/90 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg text-sm font-body font-medium"
          >
            Bekijk Meer
          </Link>
        </nav>

        <details className="md:hidden">
          <summary className="cursor-pointer text-primary font-heading font-bold text-xl">☰</summary>
          <div className="absolute top-full left-0 right-0 bg-background border-t border-primary/10 shadow-lg p-4 space-y-3">
            <Link href="/" className="block text-text hover:text-primary transition-colors font-body">
              Home
            </Link>
            <Link href="/over-ons" className="block text-text hover:text-primary transition-colors font-body">
              Over Ons
            </Link>
            <Link href="/diensten" className="block text-text hover:text-primary transition-colors font-body">
              Diensten
            </Link>
            <Link href="/werkgebied" className="block text-text hover:text-primary transition-colors font-body">
              Werkgebied
            </Link>
            <Link href="/contact" className="block text-text hover:text-primary transition-colors font-body">
              Contact
            </Link>
            <Link
              href="/contact"
              className="block px-6 py-2 bg-primary text-on-primary rounded-lg hover:bg-primary/90 transition-all duration-300 text-center font-body font-medium"
            >
              Bekijk Meer
            </Link>
          </div>
        </details>
      </div>
    </header>
  );
}

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-on-primary mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <img
              src="/images/kopinsky-makelaardij-0.jpg"
              alt="Kopinsky Makelaardij"
              className="h-8 w-auto mb-4"
              width={40}
              height={32}
            />
            <h3 className="text-lg font-heading font-bold mb-3">Kopinsky Makelaardij</h3>
            <p className="text-on-primary/80 text-sm font-body mb-4">Dé Makelaar in Waterland</p>
            <div className="space-y-2 text-sm font-body text-on-primary/80">
              <p>Trintel 70</p>
              <p>Monnickendam</p>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-heading font-bold mb-4">Diensten</h4>
            <ul className="space-y-2 text-sm font-body">
              <li>
                <Link href="/diensten" className="text-on-primary/80 hover:text-on-primary transition-colors">
                  Huizen Verkopen
                </Link>
              </li>
              <li>
                <Link href="/diensten" className="text-on-primary/80 hover:text-on-primary transition-colors">
                  Huizen Kopen
                </Link>
              </li>
              <li>
                <Link href="/diensten" className="text-on-primary/80 hover:text-on-primary transition-colors">
                  Huizen Verhuren
                </Link>
              </li>
              <li>
                <Link href="/diensten" className="text-on-primary/80 hover:text-on-primary transition-colors">
                  Waardebepaling
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-heading font-bold mb-4">Werkgebied</h4>
            <ul className="space-y-2 text-sm font-body">
              <li>
                <Link href="/werkgebied" className="text-on-primary/80 hover:text-on-primary transition-colors">
                  Monnickendam
                </Link>
              </li>
              <li>
                <Link href="/werkgebied" className="text-on-primary/80 hover:text-on-primary transition-colors">
                  Landsmeer
                </Link>
              </li>
              <li>
                <Link href="/werkgebied" className="text-on-primary/80 hover:text-on-primary transition-colors">
                  Amsterdam-Noord
                </Link>
              </li>
              <li>
                <Link href="/werkgebied" className="text-on-primary/80 hover:text-on-primary transition-colors">
                  Waterland
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-heading font-bold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm font-body">
              <li>
                <a
                  href="tel:+31643019075"
                  className="text-on-primary/80 hover:text-on-primary transition-colors"
                >
                  +31 (0) 643 019 075
                </a>
              </li>
              <li>
                <a
                  href="mailto:rick@kopinskymakelaardij.nl"
                  className="text-on-primary/80 hover:text-on-primary transition-colors"
                >
                  rick@kopinskymakelaardij.nl
                </a>
              </li>
              <li>
                <Link href="/contact" className="text-on-primary/80 hover:text-on-primary transition-colors">
                  Contact Pagina
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-on-primary/20 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm font-body text-on-primary/80">
            © {currentYear} Kopinsky Makelaardij. Alle rechten voorbehouden.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-on-primary/60 hover:text-on-primary transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-on-primary/60 hover:text-on-primary transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0m6 12.5c0 3.314-2.686 6-6 6s-6-2.686-6-6 2.686-6 6-6 6 2.686 6 6" />
              </svg>
            </a>
            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-on-primary/60 hover:text-on-primary transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "LocalBusiness",
                  "name": "Kopinsky Makelaardij",
                  "description": "Dé Makelaar in Waterland",
                  "url": "https://kopinsky-makelaardij.abn.company",
                  "telephone": "+31643019075",
                  "email": "rick@kopinskymakelaardij.nl",
                  "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "Trintel 70",
                    "addressLocality": "Monnickendam",
                    "addressCountry": "NL",
                  },
                  "areaServed": ["Monnickendam", "Landsmeer", "Amsterdam-Noord", "Amsterdam-Oost", "Waterland"],
                  "priceRange": "€€€",
                  "serviceType": ["Verkoop", "Aankoop", "Verhuur"],
                  "sameAs": [
                    "https://facebook.com/",
                    "https://instagram.com/",
                    "https://linkedin.com/",
                  ],
                },
                {
                  "@type": "WebSite",
                  "name": "Kopinsky Makelaardij",
                  "url": "https://kopinsky-makelaardij.abn.company",
                  "potentialAction": {
                    "@type": "SearchAction",
                    "target": "https://kopinsky-makelaardij.abn.company/?s={search_term_string}",
                    "query-input": "required name=search_term_string",
                  },
                },
                {
                  "@type": "BreadcrumbList",
                  "itemListElement": [
                    {
                      "@type": "ListItem",
                      "position": 1,
                      "name": "Home",
                      "item": "https://kopinsky-makelaardij.abn.company/",
                    },
                    {
                      "@type": "ListItem",
                      "position": 2,
                      "name": "Over Ons",
                      "item": "https://kopinsky-makelaardij.abn.company/over-ons",
                    },
                    {
                      "@type": "ListItem",
                      "position": 3,
                      "name": "Diensten",
                      "item": "https://kopinsky-makelaardij.abn.company/diensten",
                    },
                    {
                      "@type": "ListItem",
                      "position": 4,
                      "name": "Werkgebied",
                      "item": "https://kopinsky-makelaardij.abn.company/werkgebied",
                    },
                    {
                      "@type": "ListItem",
                      "position": 5,
                      "name": "Contact",
                      "item": "https://kopinsky-makelaardij.abn.company/contact",
                    },
                  ],
                },
              ],
            }),
          }}
        />
      </head>
      <body className="bg-background text-text font-body">
        <Navigation />
        <main className="pt-20 min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}