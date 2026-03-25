import type { Metadata } from "next";
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Over Ons | Makelaar Monnickendam & Waterland | Kopinsky Makelaardij',
  description: 'Kopinsky Makelaardij — makelaar in Monnickendam en Waterland. Tien jaar expertise in Amsterdam, persoonlijke benadering, NVM en VBO partner. Wij ontzorgen u volledig bij verkoop, aankoop en verhuur.',
};

export default function OverOnsPage() {
  return (
    <div className="bg-background">
      <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <ol itemScope itemType="https://schema.org/BreadcrumbList" className="flex items-center space-x-2 text-sm text-primary/60">
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <Link href="/" itemProp="item" className="hover:text-primary transition-colors duration-300">
              <span itemProp="name">Home</span>
            </Link>
            <meta itemProp="position" content="1" />
          </li>
          <li className="text-primary/40">/</li>
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <span itemProp="name" className="text-primary font-medium">Over Ons</span>
            <meta itemProp="position" content="2" />
          </li>
        </ol>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="mb-12 md:mb-16">
          <h1 className="text-4xl md:text-5xl font-heading text-primary mb-4">Over Kopinsky Makelaardij</h1>
          <div className="w-16 h-1 bg-accent rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="space-y-6 text-text font-body leading-relaxed">
              <p>
                Kopinsky Makelaardij ontzorgt u volledig op het vlak van verkoop, aankoop, verhuur en taxaties. Na tien leerzame jaren in de bruisende Amsterdamse woningmarkt e.o. is mij één ding duidelijk geworden. De echte aandacht en het luisteren naar de klant is er in de hedendaagse makelaardij in veel gevallen bij ingeschoten. Hier wil ik juist het verschil maken! Ik ben van mening dat het kopen en/of verkopen van een woning een emotionele aangelegenheid is, die je vaak maar 1 keer in je leven doet. Hierbij is de juiste persoonlijke begeleiding dus van essentieel belang.
              </p>

              <p>
                Onze huidige maatschappij zorgt voor drukke levens, waarbij het kopen en verkopen van een woning en bereikbaar zijn voor overleg niet alleen meer past tussen 9.00 uur en 17.00 uur. In deze tijd is het juist belangrijk om flexibel te zijn in de contactmomenten en de manier van communiceren, aangepast aan de wensen en behoeften van de klant.
              </p>

              <p>
                Gegronde marktkennis, een ruime expertise op het vlak van onderhandelen en door de vele aan- en verkopen de juiste contacten met de collega's in het vak! Zonder tussenkomst van een binnendienst of stagiaire, komt u direct in contact met mij. Dit zijn zaken waar u vanuit kunt gaan als u in zee gaat met Kopinsky Makelaardij.
              </p>

              <p>
                Bent u op zoek naar een goede belegging? Dan bent u tevens aan het juiste adres. Kopinsky Makelaardij begeleidt u gedurende het gehele traject: van aankoop tot verhuur. Neem vrijblijvend contact met mij op, dan help ik u graag verder.
              </p>
            </div>
          </div>

          <div className="md:col-span-1">
            <div className="sticky top-8">
              <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg overflow-hidden">
                <img
                  src="/images/rick-kopinsky-pasfoto-1.jpg"
                  alt="Rick Kopinsky, makelaar Monnickendam en Waterland"
                  width={400}
                  height={500}
                  className="w-full h-auto object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="mt-6 bg-primary/5 rounded-lg p-6 border border-primary/20">
                <h3 className="text-primary font-heading text-lg mb-2">Rick Kopinsky</h3>
                <p className="text-text/70 font-body text-sm">Makelaar & Eigenaar</p>
                <p className="text-text font-body text-sm mt-3 leading-relaxed">
                  Specialist in Monnickendam, Amsterdam en Waterland met tien jaar ervaring in de woningmarkt.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-primary/5 border-l-4 border-accent rounded-lg p-8 md:p-10 mb-16">
          <h2 className="text-2xl md:text-3xl font-heading text-primary mb-6">Waarom Monnickendam?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-heading text-primary mb-3 flex items-center">
                <span className="inline-block w-6 h-6 bg-accent rounded-full text-white text-center text-sm font-bold mr-3">✓</span>
                Lokale Expertise
              </h3>
              <p className="text-text font-body leading-relaxed">
                Na tien jaar in de Amsterdamse woningmarkt heb ik mijn kennis van Monnickendam, Landsmeer en Waterland uitgebouwd. Ik ken de markt, de buurten en de waarden zoals niemand anders.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-heading text-primary mb-3 flex items-center">
                <span className="inline-block w-6 h-6 bg-accent rounded-full text-white text-center text-sm font-bold mr-3">✓</span>
                Persoonlijke Begeleiding
              </h3>
              <p className="text-text font-body leading-relaxed">
                Geen callcenter, geen stagiaires — u spreekt rechtstreeks met mij. Uw woning verkopen of kopen verdient volle aandacht en deskundig advies.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-heading text-primary mb-3 flex items-center">
                <span className="inline-block w-6 h-6 bg-accent rounded-full text-white text-center text-sm font-bold mr-3">✓</span>
                Flexibel & Bereikbaar
              </h3>
              <p className="text-text font-body leading-relaxed">
                Ik begrijp dat drukke levens niet altijd passen tussen 9 en 5. Bereikbaar op uw tijdstip, op uw voorwaarden.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-heading text-primary mb-3 flex items-center">
                <span className="inline-block w-6 h-6 bg-accent rounded-full text-white text-center text-sm font-bold mr-3">✓</span>
                Beleggingsadviseur
              </h3>
              <p className="text-text font-body leading-relaxed">
                Van aankoop tot verhuur — ik begeleidt u door het gehele traject en helpt u de juiste belegging te vinden.
              </p>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-heading text-primary mb-10">Onze Certificeringen & Partners</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg p-6 border border-primary/10 hover-lift shadow-sm">
              <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 h-24 rounded mb-4 flex items-center justify-center">
                <img
                  src="/images/vbo-logo-10.jpg"
                  alt="VBO partner logo — makelaar Monnickendam"
                  width={120}
                  height={80}
                  className="object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h3 className="text-primary font-heading text-center mb-2">VBO Partner</h3>
              <p className="text-text/70 font-body text-sm text-center">Erkend beroepsmakelaar</p>
            </div>

            <div className="bg-white rounded-lg p-6 border border-primary/10 hover-lift shadow-sm">
              <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 h-24 rounded mb-4 flex items-center justify-center">
                <img
                  src="/images/nrvt-logo-12.jpg"
                  alt="NRVT partner logo"
                  width={120}
                  height={80}
                  className="object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h3 className="text-primary font-heading text-center mb-2">NRVT Partner</h3>
              <p className="text-text/70 font-body text-sm text-center">Taxatie expertise</p>
            </div>

            <div className="bg-white rounded-lg p-6 border border-primary/10 hover-lift shadow-sm">
              <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 h-24 rounded mb-4 flex items-center justify-center">
                <img
                  src="/images/nwwi-logo-13.jpg"
                  alt="NWWI partner logo — makelaar Waterland"
                  width={120}
                  height={80}
                  className="object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h3 className="text-primary font-heading text-center mb-2">NWWI Partner</h3>
              <p className="text-text/70 font-body text-sm text-center">Lokale network</p>
            </div>

            <div className="bg-white rounded-lg p-6 border border-primary/10 hover-lift shadow-sm">
              <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 h-24 rounded mb-4 flex items-center justify-center">
                <img
                  src="/images/scvm-logo-14.jpg"
                  alt="SCVM partner logo"
                  width={120}
                  height={80}
                  className="object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h3 className="text-primary font-heading text-center mb-2">SCVM Partner</h3>
              <p className="text-text/70 font-body text-sm text-center">Professionele standaarden</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-primary/10 p-8 md:p-12 mb-16">
          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            <div className="text-center">
              <div className="text-4xl font-heading text-accent mb-2">10+</div>
              <p className="text-primary font-heading text-lg mb-2">Jaren Ervaring</p>
              <p className="text-text/70 font-body">In de Amsterdamse woningmarkt en Waterland</p>
            </div>
            <div className="text-center border-l border-r border-primary/10 md:border-l-0 md:border-r-0">
              <div className="text-4xl font-heading text-accent mb-2">100%</div>
              <p className="text-primary font-heading text-lg mb-2">Persoonlijk Contact</p>
              <p className="text-text/70 font-body">Rechtstreeks contact met Rick, geen tussenpers</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-heading text-accent mb-2">4</div>
              <p className="text-primary font-heading text-lg mb-2">Erkende Partners</p>
              <p className="text-text/70 font-body">VBO, NRVT, NWWI en SCVM gecertificeerd</p>
            </div>
          </div>
        </div>

        <section className="bg-gradient-to-br from-primary to-primary/90 rounded-lg p-8 md:p-12 text-white">
          <h2 className="text-3xl md:text-4xl font-heading mb-4">Bent u klaar om te verkopen, kopen of te beleggen?</h2>
          <p className="text-on-primary/90 font-body text-lg mb-8 max-w-2xl">
            Neem vrijblijvend contact op. Rick helpt u graag verder met al uw vragen over Monnickendam, Amsterdam, Landsmeer of Waterland.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-accent hover:bg-accent/90 text-on-primary px-8 py-4 rounded-lg font-heading transition-all duration-300 hover:shadow-lg"
          >
            Contact opnemen
          </Link>
        </section>

        <div className="mt-16 pt-12 border-t border-primary/10">
          <h2 className="text-2xl font-heading text-primary mb-6">Snelle Links</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Link
              href="/diensten"
              className="p-4 rounded-lg border border-primary/20 hover:bg-primary/5 transition-colors duration-300"
            >
              <span className="text-primary font-heading">Onze Diensten</span>
              <p className="text-text/70 font-body text-sm mt-2">Verkoop, aankoop, verhuur en taxatie</p>
            </Link>
            
<Link
              href="/diensten"
              className="p-4 rounded-lg border border-primary/20 hover:bg-primary/5 transition-colors duration-300"
            >
              <span className="text-primary font-heading">Ons Aanbod</span>
              <p className="text-text/70 font-body text-sm mt-2">Bekijk ons actuele woningaanbod</p>
            </Link>
            <Link
              href="/over-ons"
              className="p-4 rounded-lg border border-primary/20 hover:bg-primary/5 transition-colors duration-300"
            >
              <span className="text-primary font-heading">Over Ons</span>
              <p className="text-text/70 font-body text-sm mt-2">Meer over Rick en ons kantoor</p>
            </Link>
            <Link
              href="/contact"
              className="p-4 rounded-lg border border-primary/20 hover:bg-primary/5 transition-colors duration-300"
            >
              <span className="text-primary font-heading">Contact</span>
              <p className="text-text/70 font-body text-sm mt-2">Neem direct contact met ons op</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}