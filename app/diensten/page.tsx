import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Diensten | Makelaar Monnickendam & Waterland | Kopinsky Makelaardij",
  description: "Kopinsky Makelaardij biedt diensten voor huizen kopen, verkopen, verhuren en taxeren in Monnickendam, Landsmeer en Waterland. Gratis waardebepaling!",
  keywords: "makelaar Monnickendam, huis verkopen Monnickendam, huis kopen Monnickendam, huis verhuren Monnickendam, waardebepaling, makelaar Waterland",
  openGraph: {
    title: "Diensten | Kopinsky Makelaardij",
    description: "Makelaar services voor Monnickendam, Landsmeer en Waterland",
    type: "website",
  },
};

export default function DienstenPage() {
  return (
    <div className="w-full">
      {/* Breadcrumb Navigation */}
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
            <span itemProp="name" className="text-primary font-medium">Diensten</span>
            <meta itemProp="position" content="2" />
          </li>
        </ol>
      </nav>

      {/* Hero Section */}
      <section className="relative w-full py-12 md:py-16 lg:py-20 bg-gradient-to-br from-primary to-primary/80 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6 leading-tight">
              Onze Diensten
            </h1>
            <p className="text-lg md:text-xl text-white/90 font-body max-w-3xl mx-auto">
              Kopinsky Makelaardij helpt u graag met al uw vastgoedwensen in Monnickendam, Landsmeer en Waterland. Van aankoop tot verkoop, verhuur tot taxatie — wij bieden professionele makelaarsdiensten met persoonlijke aandacht.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="w-full py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Service 1: Huis Aankopen */}
            <article itemScope itemType="https://schema.org/Service" className="bg-white rounded-lg shadow-lg overflow-hidden hover-lift transition-all duration-300 border border-primary/10">
              <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 h-64 md:h-72">
                <img
                  src="/images/kraaienplein-2-a-amsterdam-5.jpg"
                  alt="Huis kopen in Monnickendam en Waterland"
                  width={800}
                  height={450}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="p-6 md:p-8">
                <h2 className="text-2xl md:text-3xl font-heading font-bold text-primary mb-4">
                  <span itemProp="name">Uw Huis Aankopen</span>
                </h2>
                <p className="text-text font-body mb-4 leading-relaxed">
                  Op zoek naar uw droomhuis in Monnickendam, Landsmeer of Amsterdam-Noord? Kopinsky Makelaardij begeleidt u stap voor stap door het koopproces. We helpen u de juiste woning vinden, onderhandelen over de beste prijs en zorgen voor een vlotte afhandeling van alle papierwerk. Met onze lokale expertise en marktkennis kunt u vertrouwen op professioneel advies.
                </p>
                <ul className="space-y-2 mb-6 text-text font-body">
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold mt-1">✓</span>
                    <span>Professioneel huizenzoeking en selectie</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold mt-1">✓</span>
                    <span>Onderhandelingsondersteuning</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold mt-1">✓</span>
                    <span>Begeleiding bij inspectie en financiering</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold mt-1">✓</span>
                    <span>Expertise in de regio Waterland</span>
                  </li>
                </ul>
                <Link href="/contact" className="inline-block bg-primary text-on-primary px-6 py-3 rounded-lg font-heading font-bold hover:bg-primary/90 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg">
                  Meer Informatie
                </Link>
              </div>
            </article>

            {/* Service 2: Huis Verkopen */}
            <article itemScope itemType="https://schema.org/Service" className="bg-white rounded-lg shadow-lg overflow-hidden hover-lift transition-all duration-300 border border-primary/10">
              <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 h-64 md:h-72">
                <img
                  src="/images/kamillestraat-24-amsterdam-8.jpg"
                  alt="Huis verkopen in Monnickendam - gratis waardebepaling"
                  width={800}
                  height={450}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="p-6 md:p-8">
                <h2 className="text-2xl md:text-3xl font-heading font-bold text-primary mb-4">
                  <span itemProp="name">Uw Huis Verkopen</span>
                </h2>
                <p className="text-text font-body mb-4 leading-relaxed">
                  Wilt u uw huis verkopen in Monnickendam, Waterland of Amsterdam? Wij zorgen voor een professionele verkoopbegeleiding van begin tot eind. Kopinsky Makelaardij biedt een gratis waardebepaling, zorgt voor effectieve marketing en professionele bezichtigingen. Ons doel is de best mogelijke prijs voor uw woning.
                </p>
                <ul className="space-y-2 mb-6 text-text font-body">
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold mt-1">✓</span>
                    <span>Gratis waardebepaling van uw woning</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold mt-1">✓</span>
                    <span>Professionele fotografie en beschrijving</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold mt-1">✓</span>
                    <span>Brede marketinguitvoering</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold mt-1">✓</span>
                    <span>Begeleiding bij onderhandelingen</span>
                  </li>
                </ul>
                <Link href="/contact" className="inline-block bg-accent text-on-secondary px-6 py-3 rounded-lg font-heading font-bold hover:bg-accent/90 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg">
                  Gratis Waardebepaling
                </Link>
              </div>
            </article>

            {/* Service 3: Huis Verhuren */}
            <article itemScope itemType="https://schema.org/Service" className="bg-white rounded-lg shadow-lg overflow-hidden hover-lift transition-all duration-300 border border-primary/10">
              <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 h-64 md:h-72">
                <img
                  src="/images/kraaienplein-2-b-amsterdam-6.jpg"
                  alt="Huis verhuren in Monnickendam en Waterland"
                  width={800}
                  height={450}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="p-6 md:p-8">
                <h2 className="text-2xl md:text-3xl font-heading font-bold text-primary mb-4">
                  <span itemProp="name">Uw Huis Verhuren</span>
                </h2>
                <p className="text-text font-body mb-4 leading-relaxed">
                  U heeft een woning die u wilt verhuren? Kopinsky Makelaardij biedt volledige verhuurondersteuning in Monnickendam, Landsmeer en de hele Waterland-regio. Wij helpen u geschikte huurders vinden, zorggen voor juiste contracten en begeleiding. Rentabiliteit en zorgeloos beheer staan centraal.
                </p>
                <ul className="space-y-2 mb-6 text-text font-body">
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold mt-1">✓</span>
                    <span>Huurdersselectie en screening</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold mt-1">✓</span>
                    <span>Professionele huurcontracten</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold mt-1">✓</span>
                    <span>Verhuurmarketing en bezichtigingen</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold mt-1">✓</span>
                    <span>Onderhoud en incasso begeleiding</span>
                  </li>
                </ul>
                <Link href="/contact" className="inline-block bg-primary text-on-primary px-6 py-3 rounded-lg font-heading font-bold hover:bg-primary/90 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg">
                  Meer Informatie
                </Link>
              </div>
            </article>

            {/* Service 4: Huis Taxeren */}
            <article itemScope itemType="https://schema.org/Service" className="bg-white rounded-lg shadow-lg overflow-hidden hover-lift transition-all duration-300 border border-primary/10">
              <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 h-64 md:h-72">
                <img
                  src="/images/zuiderzeelaan-92-landsmeer-3.jpg"
                  alt="Woningtaxatie en waardebepaling in Waterland"
                  width={800}
                  height={450}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="p-6 md:p-8">
                <h2 className="text-2xl md:text-3xl font-heading font-bold text-primary mb-4">
                  <span itemProp="name">Uw Huis Taxeren</span>
                </h2>
                <p className="text-text font-body mb-4 leading-relaxed">
                  Wilt u weten wat uw woning waard is? Kopinsky Makelaardij voert professionale taxaties en waardebepalingen uit voor huizen in Monnickendam, Waterland en Amsterdam. Op basis van marktanalyse, vergelijkbare objecten en de toestand van de woning bepalen wij een betrouwbare waarde voor uw vastgoed.
                </p>
                <ul className="space-y-2 mb-6 text-text font-body">
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold mt-1">✓</span>
                    <span>Deskundige marktanalyse</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold mt-1">✓</span>
                    <span>Vergelijking met soortgelijke woningen</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold mt-1">✓</span>
                    <span>Detaillede inspectie en rapportage</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold mt-1">✓</span>
                    <span>Betrouwbare waardebepalingsdocumenten</span>
                  </li>
                </ul>
                <Link href="/contact" className="inline-block bg-primary text-on-primary px-6 py-3 rounded-lg font-heading font-bold hover:bg-primary/90 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg">
                  Meer Informatie
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}