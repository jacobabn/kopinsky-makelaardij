import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Kopinsky Makelaardij",
  description: "Neem contact op met Kopinsky Makelaardij in Monnickendam. Wij helpen u graag met uw woning verkopen of kopen.",
};

export default function ContactPage() {
  return (
    <div className="bg-background">
      <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <ol itemScope itemType="https://schema.org/BreadcrumbList" className="flex items-center space-x-2 text-sm text-primary/60">
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <Link href="/" itemProp="item" className="hover:text-primary transition-colors">
              <span itemProp="name">Home</span>
            </Link>
            <meta itemProp="position" content="1" />
          </li>
          <li className="text-primary/40">/</li>
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <span itemProp="name" className="text-primary font-medium">Contact</span>
            <meta itemProp="position" content="2" />
          </li>
        </ol>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-heading text-primary mb-4">Contact opnemen</h1>
          <p className="text-lg text-text font-body">Heeft u vragen over het verkopen of kopen van uw woning? Neem gerust contact met ons op. Kopinsky Makelaardij staat graag voor u klaar.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-heading text-primary mb-6">Stuur ons een bericht</h2>
              <form action="#" method="POST" className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="naam" className="block text-sm font-body text-text mb-2">Naam *</label>
                    <input
                      type="text"
                      id="naam"
                      name="naam"
                      required
                      className="w-full px-4 py-3 border border-primary/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent font-body text-text"
                      placeholder="Uw naam"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-body text-text mb-2">E-mailadres *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 border border-primary/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent font-body text-text"
                      placeholder="uw@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="telefoon" className="block text-sm font-body text-text mb-2">Telefoonnummer *</label>
                    <input
                      type="tel"
                      id="telefoon"
                      name="telefoon"
                      required
                      className="w-full px-4 py-3 border border-primary/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent font-body text-text"
                      placeholder="+31 (0) 6..."
                    />
                  </div>
                  <div>
                    <label htmlFor="onderwerp" className="block text-sm font-body text-text mb-2">Onderwerp *</label>
                    <select
                      id="onderwerp"
                      name="onderwerp"
                      required
                      className="w-full px-4 py-3 border border-primary/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent font-body text-text"
                    >
                      <option value="">Kies een onderwerp</option>
                      <option value="waardebepaling">Gratis waardebepaling</option>
                      <option value="verkopen">Huis verkopen</option>
                      <option value="kopen">Huis kopen</option>
                      <option value="verhuren">Huis verhuren</option>
                      <option value="overig">Overig</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="bericht" className="block text-sm font-body text-text mb-2">Bericht *</label>
                  <textarea
                    id="bericht"
                    name="bericht"
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-primary/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent font-body text-text"
                    placeholder="Uw bericht..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary text-on-primary py-3 rounded-lg font-heading font-semibold transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
                >
                  Bericht versturen
                </button>
              </form>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-lg p-6" itemScope itemType="https://schema.org/ContactPage">
              <h3 className="text-xl font-heading text-primary mb-6">Contactgegevens</h3>

              <div className="space-y-5">
                <div>
                  <p className="text-sm text-text/70 font-body mb-1">Telefoonnummer</p>
                  <a
                    href="tel:+31643019075"
                    className="text-accent font-heading text-lg hover:text-primary transition-colors"
                  >
                    +31 (0) 643 019 075
                  </a>
                </div>

                <div>
                  <p className="text-sm text-text/70 font-body mb-1">E-mailadres</p>
                  <a
                    href="mailto:rick@kopinskymakelaardij.nl"
                    className="text-accent font-body hover:text-primary transition-colors break-all"
                  >
                    rick@kopinskymakelaardij.nl
                  </a>
                </div>

                <div>
                  <p className="text-sm text-text/70 font-body mb-1">Bezoekadres</p>
                  <p className="text-text font-body">Trintel 70</p>
                  <p className="text-text font-body">1141 LR Monnickendam</p>
                </div>

                <div>
                  <p className="text-sm text-text/70 font-body mb-1">Openingstijden</p>
                  <p className="text-text font-body">Maandag - Vrijdag</p>
                  <p className="text-text font-body">09:00 - 17:00</p>
                </div>

                <a
                  href="https://wa.me/31643019075?text=Hallo%20Rick,%20ik%20wil%20graag%20contact%20opnemen"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block w-full text-center bg-green-500 text-white py-3 rounded-lg font-heading font-semibold transition-all duration-300 hover:scale-[1.02] hover:shadow-lg mt-6"
                >
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-heading text-primary mb-4">Partners & certificering</h3>
              <ul className="space-y-2 font-body text-text">
                <li className="flex items-center">
                  <span className="text-accent mr-2">✓</span> VBO
                </li>
                <li className="flex items-center">
                  <span className="text-accent mr-2">✓</span> NRVT
                </li>
                <li className="flex items-center">
                  <span className="text-accent mr-2">✓</span> NWWI
                </li>
                <li className="flex items-center">
                  <span className="text-accent mr-2">✓</span> SCVM
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-heading text-primary mb-6">Onze locatie</h2>
          <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg shadow-lg h-96">
            <iframe
              src="https://maps.google.com/maps?q=Trintel+70,+Monnickendam&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0"
              title="Kopinsky Makelaardij locatie op kaart"
            ></iframe>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-heading text-primary mb-3">Vanaf Amsterdam</h3>
            <p className="text-text font-body mb-2">Rijdtijd: ca. 20 minuten</p>
            <p className="text-sm text-text/70 font-body">Via A10 ringweg richting Uitdam, dan de N247</p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-heading text-primary mb-3">Vanaf Landsmeer</h3>
            <p className="text-text font-body mb-2">Rijdtijd: ca. 5 minuten</p>
            <p className="text-sm text-text/70 font-body">Directe verbinding via de N516</p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-heading text-primary mb-3">Vanaf Purmerend</h3>
            <p className="text-text font-body mb-2">Rijdtijd: ca. 15 minuten</p>
            <p className="text-sm text-text/70 font-body">Via de N247 richting Monnickendam</p>
          </div>
        </div>
      </div>
    </div>
  );
}