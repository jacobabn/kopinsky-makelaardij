import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Makelaar Monnickendam | Kopinsky Makelaardij | Waterland",
  description: "Makelaar Monnickendam, Amsterdam en Waterland. Kopinsky Makelaardij helpt u bij aankoop, verkoop, verhuur en taxatie van uw woning. 10+ jaar ervaring.",
  keywords: "makelaar Monnickendam, makelaardij Monnickendam, huis verkopen Monnickendam, woning kopen Monnickendam, makelaar Waterland, makelaar Landsmeer, NVM makelaar",
  openGraph: {
    title: "Makelaar Monnickendam | Kopinsky Makelaardij",
    description: "Dé makelaar voor Amsterdam, Waterland en Landsmeer",
    url: "https://kopinskymakelaardij.nl",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <div className="w-full">
      <section className="relative w-full h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-transparent z-10"></div>
        <img
          src="/images/kopinsky-afbeelding-9.jpg"
          alt="Makelaar Monnickendam Waterland kantoor en werkgebied"
          width={1920}
          height={700}
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <div className="relative z-20 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Uw makelaar voor Amsterdam, Waterland en Landsmeer!
          </h1>
          <p className="text-lg sm:text-xl text-white/90 mb-8 font-body max-w-2xl mx-auto">
            Kopinsky Makelaardij — Dé makelaar in Monnickendam
          </p>
          <Link
            href="/contact"
            className="inline-block bg-accent hover:bg-accent/90 text-white font-heading font-semibold px-8 py-4 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            Bekijk Meer
          </Link>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-white animate-bounce">
          <svg className="w-6 h-6 sm:w-8 sm:h-8" fill="currentColor" viewBox="0 0 24 24">
            <path d="M7 10l5 5 5-5z" />
          </svg>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-12 text-center">
            Kopinsky Makelaardij helpt u graag met…
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg shadow-sm p-8 hover-lift transition-all duration-300 text-center group overflow-hidden">
              <div className="mb-6 inline-flex justify-center items-center w-16 h-16 bg-accent/10 rounded-full group-hover:bg-accent/20 transition-colors duration-300">
                <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l9-9 9 9M5 10v10a1 1 0 001 1h3v-5h4v5h3a1 1 0 001-1v-10" />
                </svg>
              </div>
              <h3 className="font-heading text-xl font-bold text-primary mb-3">Uw Huis Kopen</h3>
              <p className="text-text font-body text-sm leading-relaxed mb-6">
                Wij helpen u bij het vinden en kopen van uw droomwoning in Monnickendam, Amsterdam of Waterland.
              </p>
              <Link href="/diensten" className="text-accent font-semibold hover:text-accent/80 transition-colors duration-300">
                Lees meer →
              </Link>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-8 hover-lift transition-all duration-300 text-center group overflow-hidden">
              <div className="mb-6 inline-flex justify-center items-center w-16 h-16 bg-accent/10 rounded-full group-hover:bg-accent/20 transition-colors duration-300">
                <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
              <h3 className="font-heading text-xl font-bold text-primary mb-3">Uw Huis Verkopen</h3>
              <p className="text-text font-body text-sm leading-relaxed mb-6">
                Met 10+ jaar ervaring brengen wij uw woning professioneel op de markt en realiseren de beste verkoopprijs.
              </p>
              <Link href="/diensten" className="text-accent font-semibold hover:text-accent/80 transition-colors duration-300">
                Lees meer →
              </Link>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-8 hover-lift transition-all duration-300 text-center group overflow-hidden">
              <div className="mb-6 inline-flex justify-center items-center w-16 h-16 bg-accent/10 rounded-full group-hover:bg-accent/20 transition-colors duration-300">
                <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-heading text-xl font-bold text-primary mb-3">Uw Huis Verhuren</h3>
              <p className="text-text font-body text-sm leading-relaxed mb-6">
                U wilt uw woning verhuren? Kopinsky Makelaardij verzorgt de volledige verhuurservice voor u.
              </p>
              <Link href="/diensten" className="text-accent font-semibold hover:text-accent/80 transition-colors duration-300">
                Lees meer →
              </Link>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-8 hover-lift transition-all duration-300 text-center group overflow-hidden">
              <div className="mb-6 inline-flex justify-center items-center w-16 h-16 bg-accent/10 rounded-full group-hover:bg-accent/20 transition-colors duration-300">
                <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="font-heading text-xl font-bold text-primary mb-3">Uw Huis Taxeren</h3>
              <p className="text-text font-body text-sm leading-relaxed mb-6">
                Onze onafhankelijke waardebepaling biedt u een reëel beeld van uw woningwaarde.
              </p>
              <Link href="/diensten" className="text-accent font-semibold hover:text-accent/80 transition-colors duration-300">
                Lees meer →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg">
              <img
                src="/images/rick-kopinsky-pasfoto-1.jpg"
                alt="Rick Kopinsky makelaar Monnickendam"
                width={500}
                height={500}
                className="w-full h-auto object-cover rounded-lg"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-6">
                Over Kopinsky Makelaardij
              </h2>
              <div className="space-y-4 text-text font-body leading-relaxed">
                <p>
                  Kopinsky Makelaardij ontzorgt u volledig op het vlak van verkoop, aankoop, verhuur en taxaties. Na tien leerzame jaren in de bruisende Amsterdamse woningmarkt e.o. is mij één ding duidelijk geworden. De echte aandacht en het luisteren naar de klant is er in de hedendaagse makelaardij in veel gevallen bij ingeschoten. Hier wil ik juist het verschil maken!
                </p>
                <p>
                  Ik ben van mening dat het kopen en/of verkopen van een woning een emotionele aangelegenheid is, die je vaak maar 1 keer in je leven doet. Hierbij is de juiste persoonlijke begeleiding dus van essentieel belang.
                </p>
                <p>
                  Onze huidige maatschappij zorgt voor drukke levens, waarbij het kopen en verkopen van een woning en bereikbaar zijn voor overleg niet alleen meer past tussen 9.00 uur en 17.00 uur. In deze tijd is het juist belangrijk om flexibel beschikbaar te zijn voor onze klanten.
                </p>
              </div>
              <Link
                href="/over-ons"
                className="inline-block mt-8 bg-primary hover:bg-primary/90 text-on-primary font-heading font-semibold px-6 py-3 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg"
              >
                Lees ons volledig verhaal
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-12 text-center">
            Huidig aanbod Kopinsky Makelaardij
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-sm overflow-hidden hover-lift transition-all duration-300 group">
              <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 h-48 sm:h-56">
                <img
                  src="/images/kraaienplein-2-a-amsterdam-5.jpg"
                  alt="Kraaienplein 2-A Amsterdam te koop"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="p-6">
                <h3 className="font-heading text-lg font-bold text-primary mb-2">Kraaienplein 2-A</h3>
                <p className="text-sm text-text/70 font-body mb-4">Amsterdam</p>
                <p className="text-2xl font-bold text-accent mb-4">€ 425.000</p>
                <Link href="/diensten" className="text-accent font-semibold hover:text-accent/80 transition-colors duration-300">
                  Details →
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm overflow-hidden hover-lift transition-all duration-300 group">
              <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 h-48 sm:h-56">
                

              </div>
              <div className="p-6">
                <h3 className="font-heading text-lg font-bold text-primary mb-2">Herengracht 123</h3>
                <p className="text-sm text-text/70 font-body mb-4">Amsterdam</p>
                <p className="text-2xl font-bold text-accent mb-4">€ 750.000</p>
                <Link href="/diensten" className="text-accent font-semibold hover:text-accent/80 transition-colors duration-300">
                  Details →
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm overflow-hidden hover-lift transition-all duration-300 group">
              <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 h-48 sm:h-56">
                
              </div>
              <div className="p-6">
                <h3 className="font-heading text-lg font-bold text-primary mb-2">Keizersgracht 456</h3>
                <p className="text-sm text-text/70 font-body mb-4">Amsterdam</p>
                <p className="text-2xl font-bold text-accent mb-4">€ 595.000</p>
                <Link href="/diensten" className="text-accent font-semibold hover:text-accent/80 transition-colors duration-300">
                  Details →
                </Link>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/diensten"
              className="inline-block bg-accent text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300 hover:bg-accent/90 hover:shadow-lg"
            >
              Bekijk al ons aanbod
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}