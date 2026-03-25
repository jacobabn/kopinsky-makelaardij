import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Werkgebied Monnickendam | Makelaar Waterland & Landsmeer | Kopinsky Makelaardij",
  description: "Kopinsky Makelaardij is dé makelaar in Monnickendam, Waterland en Landsmeer. Huis verkopen, kopen of taxeren in uw regio.",
  keywords: "makelaar Monnickendam, makelaar Waterland, makelaar Landsmeer, huis verkopen Monnickendam, woning kopen Monnickendam, makelaardij Amsterdam-Noord",
};

export default function Werkgebied() {
  return (
    <div className="min-h-screen bg-background">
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
            <span itemProp="name" className="text-primary font-medium">Werkgebied</span>
            <meta itemProp="position" content="2" />
          </li>
        </ol>
      </nav>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-heading text-primary mb-6">
            Uw makelaar voor Monnickendam, Waterland en Landsmeer
          </h1>
          <p className="text-lg text-text max-w-3xl mx-auto leading-relaxed">
            Kopinsky Makelaardij is gespecialiseerd in het verkopen, kopen en verhuren van woningen in de regio Amsterdam-Noord, Monnickendam en Waterland. Met lokale expertise en persoonlijke aandacht begeleiden wij u bij het vinden van uw droomhuis.
          </p>
        </div>
      </section>

      <section className="bg-primary/5 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-heading text-primary mb-12 text-center">
            Monnickendam — Het Hart van Waterland
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg">
              <img 
                src="/images/kopinsky-afbeelding-9.jpg" 
                alt="Makelaar kantoor Monnickendam aan het water" 
                width={600} 
                height={400} 
                className="w-full h-80 object-cover relative z-10 rounded-lg" 
                loading="lazy" 
                decoding="async"
              />
            </div>
            <div className="space-y-6">
              <p className="text-text text-lg leading-relaxed">
                Monnickendam is een pittoresk waterstadje aan de rand van Amsterdam, gelegen in het hart van Waterland. Dit historische havenplaatsje combineert authentiek dorpskarakter met moderne voorzieningen en uitstekende verbindingen naar Amsterdam.
              </p>
              <p className="text-text text-lg leading-relaxed">
                Met zijn brede straten, karaktervolle grachten en levendig centrum is Monnickendam een geliefd woongebied voor gezinnen, starters en jongeren die zoeken naar een balans tussen ruimte, gemeenschap en stedelijke bereikbaarheid. De gemiddelde woningprijzen liggen aanzienlijk lager dan Amsterdam-centrum, terwijl de leefkwaliteit hoog is.
              </p>
              <div className="pt-4">
                <Link 
                  href="/contact" 
                  className="inline-block bg-primary text-on-primary px-8 py-3 rounded-lg font-medium hover:bg-primary/90 transition-all duration-300 hover:shadow-lg"
                >
                  Gratis waardebepaling Monnickendam
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl md:text-4xl font-heading text-primary mb-12 text-center">
          Onze Werkgebieden
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white border border-primary/10 rounded-lg overflow-hidden hover-lift transition-all duration-300">
            <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 h-48">
              <img 
                src="/images/overleek-1-a-monnickendam-7.jpg" 
                alt="Woning Monnickendam" 
                width={400} 
                height={300} 
                className="w-full h-full object-cover" 
                loading="lazy" 
                decoding="async"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-heading text-primary mb-3">Monnickendam</h3>
              <p className="text-text text-sm leading-relaxed mb-4">
                Pittoresk waterstadje met historisch centrum, gemiddelde woningprijs €450.000 - €550.000. Ideaal voor gezinnen en starters die zoeken naar karakter en ruimte.
              </p>
              <Link 
                href="/contact" 
                className="text-primary font-medium hover:underline inline-flex items-center"
              >
                Meer informatie →
              </Link>
            </div>
          </div>

          <div className="bg-white border border-primary/10 rounded-lg overflow-hidden hover-lift transition-all duration-300">
            <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 h-48">
              <img 
                src="/images/zuiderzeelaan-92-landsmeer-3.jpg" 
                alt="Woning Landsmeer" 
                width={400} 
                height={300} 
                className="w-full h-full object-cover" 
                loading="lazy" 
                decoding="async"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-heading text-primary mb-3">Landsmeer</h3>
              <p className="text-text text-sm leading-relaxed mb-4">
                Rustige landsgemeente met polderlandschap, veel groen en ruime woningen. Populair bij gezinnen door scholen, sport en recreatiemogelijkheden.
              </p>
              <Link 
                href="/contact" 
                className="text-primary font-medium hover:underline inline-flex items-center"
              >
                Meer informatie →
              </Link>
            </div>
          </div>

          <div className="bg-white border border-primary/10 rounded-lg overflow-hidden hover-lift transition-all duration-300">
            <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 h-48">
              <img 
                src="/images/kraaienplein-2-a-amsterdam-5.jpg" 
                alt="Woning Amsterdam-Noord" 
                width={400} 
                height={300} 
                className="w-full h-full object-cover" 
                loading="lazy" 
                decoding="async"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-heading text-primary mb-3">Amsterdam-Noord</h3>
              <p className="text-text text-sm leading-relaxed mb-4">
                Dynamische stadsdelen met creatieve community, veel werk- en woonruimte. Gemiddelde woningprijs €500.000 - €700.000 met sterke groei.
              </p>
              <Link 
                href="/contact" 
                className="text-primary font-medium hover:underline inline-flex items-center"
              >
                Meer informatie →
              </Link>
            </div>
          </div>

          <div className="bg-white border border-primary/10 rounded-lg overflow-hidden hover-lift transition-all duration-300">
            <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 h-48">
              <img 
                src="/images/kamillestraat-24-amsterdam-8.jpg" 
                alt="Woning Waterland" 
                width={400} 
                height={300} 
                className="w-full h-full object-cover" 
                loading="lazy" 
                decoding="async"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-heading text-primary mb-3">Waterland</h3>
              <p className="text-text text-sm leading-relaxed mb-4">
                Groene regio met dorpen als Volendam, Edam en Marken. Typisch Noord-Hollands karakter met uitstekende bereikbaarheid naar Amsterdam.
              </p>
              <Link 
                href="/contact" 
                className="text-primary font-medium hover:underline inline-flex items-center"
              >
                Meer informatie →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-primary/5 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-heading text-primary mb-12 text-center">
            Waarom Kiezen voor Kopinsky?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-8 border border-primary/10 hover-lift transition-all duration-300">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mb-6">
                <span className="text-2xl">🏠</span>
              </div>
              <h3 className="text-xl font-heading text-primary mb-4">Lokale Expertise</h3>
              <p className="text-text leading-relaxed">
                Met jarenlange ervaring in Monnickendam, Waterland en Amsterdam-Noord kennen we de regio door en door. We begrijpen de lokale woningmarkt en wat woningen werkelijk waard zijn.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 border border-primary/10 hover-lift transition-all duration-300">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mb-6">
                <span className="text-2xl">✓</span>
              </div>
              <h3 className="text-xl font-heading text-primary mb-4">Gecertificeerd & Betrouwbaar</h3>
              <p className="text-text leading-relaxed">
                We zijn onderdeel van VBO, NRVT en andere vakorganisaties. Uw zaak is in veilige handen met professionele dienstverlening en NVM-waarden.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 border border-primary/10 hover-lift transition-all duration-300">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mb-6">
                <span className="text-2xl">💼</span>
              </div>
              <h3 className="text-xl font-heading text-primary mb-4">Persoonlijke Aandacht</h3>
              <p className="text-text leading-relaxed">
                Bij Kopinsky staat u niet in een rij. We kennen u persoonlijk en geven maximale aandacht aan uw huisverkoop, aankoop of taxatie.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl md:text-4xl font-heading text-primary mb-12 text-center">
          Marktgegevens & Prijzen
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white border border-primary/10 rounded-lg p-8 text-center hover-lift transition-all duration-300">
            <p className="text-primary/60 text-sm font-medium mb-2 uppercase">Gemiddelde Prijs Monnickendam</p>
            <p className="text-4xl font-heading text-primary mb-2">€495k</p>
            <p className="text-text text-sm">Voor een gemiddelde eengezinswoning</p>
          </div>

          <div className="bg-white border border-primary/10 rounded-lg p-8 text-center hover-lift transition-all duration-300">
            <p className="text-primary/60 text-sm font-medium mb-2 uppercase">Groei per Jaar</p>
            <p className="text-4xl font-heading text-primary mb-2">+3-4%</p>
            <p className="text-text text-sm">Stabiele waardestijging in regio</p>
          </div>

          <div className="bg-white border border-primary/10 rounded-lg p-8 text-center hover-lift transition-all duration-300">
            <p className="text-primary/60 text-sm font-medium mb-2 uppercase">Verkoopduur</p>
            <p className="text-4xl font-heading text-primary mb-2">24-30</p>
            <p className="text-text text-sm">dagen gemiddeld tot verkocht</p>
          </div>

          <div className="bg-white border border-primary/10 rounded-lg p-8 text-center hover-lift transition-all duration-300">
            <p className="text-primary/60 text-sm font-medium mb-2 uppercase">Vraagprijs Realiteit</p>
            <p className="text-4xl font-heading text-primary mb-2">98-102%</p>
            <p className="text-text text-sm">Huizen verkopen dicht bij vraagprijs</p>
          </div>
        </div>
</section>

      <section className="bg-primary/5 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-heading text-primary mb-12 text-center">
            Waarom Kiezen voor Onze Makelaardij in Monnickendam?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-8 hover-lift transition-all duration-300">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <span className="text-primary text-xl">🏡</span>
              </div>
              <h3 className="text-xl font-heading text-primary mb-3">Lokale Expertise</h3>
              <p className="text-text leading-relaxed">
                Wij kennen Monnickendam en de omliggende regio als geen ander. Van de historische grachtenpanden tot de moderne nieuwbouwwijken — wij weten wat uw woning waard is.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 hover-lift transition-all duration-300">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <span className="text-primary text-xl">📊</span>
              </div>
              <h3 className="text-xl font-heading text-primary mb-3">Transparante Aanpak</h3>
              <p className="text-text leading-relaxed">
                U wordt stap voor stap begeleid door het gehele proces. Geen verrassingen, maar duidelijke communicatie en eerlijk advies bij elke stap van de aan- of verkoop.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 hover-lift transition-all duration-300">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <span className="text-primary text-xl">🤝</span>
              </div>
              <h3 className="text-xl font-heading text-primary mb-3">Persoonlijke Begeleiding</h3>
              <p className="text-text leading-relaxed">
                Bij ons bent u geen nummer. Wij nemen de tijd voor uw situatie en zorgen voor een persoonlijke aanpak die past bij uw wensen en doelstellingen.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-3xl md:text-4xl font-heading text-primary mb-6">
          Klaar om te Starten in Monnickendam?
        </h2>
        <p className="text-text text-lg mb-8 max-w-2xl mx-auto">
          Neem vandaag nog contact met ons op voor een vrijblijvend gesprek over uw vastgoedwensen in Monnickendam en omgeving.
        </p>
        <a
          href="/contact"
          className="inline-block bg-primary text-white font-medium px-8 py-4 rounded-lg hover:bg-primary/90 transition-colors duration-300"
        >
          Neem Contact Op
        </a>
      </section>
    </div>
  );
}