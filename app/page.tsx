import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import QuickQuoteForm from "@/components/QuickQuoteForm";
import FaqAccordion from "@/components/FaqAccordion";

export default function Home() {
  return (
    <main>
      {/* HERO SECTION AVEC HEADER INTÉGRÉ */}
      <div
        className="relative min-h-[600px] lg:min-h-[700px] bg-cover bg-center text-white"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url('/images/btp_heavy_machinery.jpg')",
        }}
      >
        <Navbar />

        {/* HERO CONTENT */}
        <div className="max-w-5xl mx-auto px-6 text-center py-24 lg:py-36">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-300 mb-2">
            Équipements BTP — Bénin et sous-région
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight text-[#FFC107] leading-tight mb-6">
            Sourcing. Achat. Distribution d&apos;équipements BTP
          </h1>
          <p className="text-sm md:text-base text-gray-200 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Vous décrivez le matériel dont vous avez besoin. Nous l&apos;identifions chez nos
            fournisseurs, négocions le prix et l&apos;acheminons jusqu&apos;à votre chantier.
            Transport et dédouanement compris, avec un seul interlocuteur du devis à la
            livraison.
          </p>

          {/* Call To Actions */}
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#devis"
              className="bg-[#FFC107] hover:bg-yellow-500 text-black font-extrabold text-xs uppercase px-7 py-3.5 rounded-sm transition"
            >
              Demander une cotation
            </a>
            <a
              href="https://wa.me/2290197000000"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-white/80 hover:bg-white hover:text-black font-extrabold text-xs uppercase px-7 py-3 rounded-sm transition"
            >
              Écrire sur WhatsApp
            </a>
          </div>
        </div>

        {/* CAROUSEL DOTS INDICATORS */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2">
          <span className="w-3 h-3 rounded-full border-2 border-[#FFC107] bg-[#FFC107]"></span>
          <span className="w-2.5 h-2.5 rounded-full border border-white/60"></span>
          <span className="w-2.5 h-2.5 rounded-full border border-white/60"></span>
          <span className="w-2.5 h-2.5 rounded-full border border-white/60"></span>
        </div>
      </div>

      {/* ABOUT SECTION AVEC FOND FILIGRANE & ÉQUIPE */}
      <section className="relative bg-gray-50 py-20 overflow-hidden">
        <div
          className="absolute inset-0 opacity-5 pointer-events-none bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1000')",
          }}
        ></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
            {/* Colonne Texte & Stats */}
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
                À propos de KAYRO SERVICES
              </p>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-gray-900">
                Un interlocuteur,{" "}
                <span className="text-[#FFC107]">pas un intermédiaire de plus</span>
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                Acheter du matériel BTP à l&apos;international, c&apos;est jongler entre un
                fournisseur, un transitaire, un transporteur et un déclarant en douane. Chacun
                renvoie vers l&apos;autre dès qu&apos;un délai glisse. KAYRO prend la chaîne entière en
                charge : identification du matériel, négociation auprès du fabricant,
                acheminement et formalités douanières, jusqu&apos;à la livraison sur votre
                chantier.
              </p>

              {/* Grille de Statistiques */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-gray-200">
                <div>
                  <p className="text-3xl font-black text-gray-900">05</p>
                  <p className="text-[11px] font-bold text-gray-500 uppercase mt-1">
                    Familles d&apos;équipements
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-black text-gray-900">48 h</p>
                  <p className="text-[11px] font-bold text-gray-500 uppercase mt-1">
                    Délai de cotation
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-black text-gray-900">06</p>
                  <p className="text-[11px] font-bold text-gray-500 uppercase mt-1">
                    Étapes jusqu&apos;au chantier
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-black text-gray-900">01</p>
                  <p className="text-[11px] font-bold text-gray-500 uppercase mt-1">
                    Interlocuteur unique
                  </p>
                </div>
              </div>

              {/* CTAs Section About */}
              <div className="flex items-center gap-4 pt-4">
                <Link
                  href="/a-propos"
                  className="bg-[#FFC107] hover:bg-yellow-500 text-black font-extrabold text-xs uppercase px-6 py-3 rounded-sm transition"
                >
                  Lire la suite
                </Link>
                <Link
                  href="/comment-ca-marche"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase text-gray-800 hover:text-[#FFC107] transition"
                >
                  <span className="w-7 h-7 bg-white border border-gray-300 rounded-full flex items-center justify-center text-xs shadow-sm">
                    ▶
                  </span>
                  Voir notre méthode
                </Link>
              </div>
            </div>

            {/* Colonne Image */}
            <div className="lg:col-span-5 flex justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/btp_heavy_machinery.jpg"
                alt="Équipement BTP KAYRO"
                className="rounded-sm shadow-lg max-h-[400px] w-full object-cover"
              />
            </div>
          </div>

          {/* BAS DE PAGE / MINI CARTES DE SERVICES */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-gray-200">
            {/* Service 1 */}
            <div className="flex items-start gap-4 p-4 bg-white rounded-sm shadow-sm border border-gray-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/btp_gros_oeuvre.jpg"
                alt="Sourcing"
                className="w-16 h-16 object-cover rounded-sm flex-shrink-0"
              />
              <div>
                <h3 className="text-xs font-extrabold uppercase text-gray-900">
                  Sourcing matériel
                </h3>
                <p className="text-[11px] text-gray-500 mt-1 leading-snug">
                  Identification de l&apos;équipement auprès de fabricants et de revendeurs
                  agréés. Une fonction suffit.
                </p>
              </div>
            </div>

            {/* Service 2 */}
            <div className="flex items-start gap-4 p-4 bg-white rounded-sm shadow-sm border border-gray-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/btp_outillage.jpg"
                alt="Achat négocié"
                className="w-16 h-16 object-cover rounded-sm flex-shrink-0"
              />
              <div>
                <h3 className="text-xs font-extrabold uppercase text-gray-900">
                  Achat négocié
                </h3>
                <p className="text-[11px] text-gray-500 mt-1 leading-snug">
                  Négociation directe auprès du fournisseur pour obtenir des tarifs usine, sans
                  coût caché.
                </p>
              </div>
            </div>

            {/* Service 3 */}
            <div className="flex items-start gap-4 p-4 bg-white rounded-sm shadow-sm border border-gray-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/btp_logistique.jpg"
                alt="Distribution"
                className="w-16 h-16 object-cover rounded-sm flex-shrink-0"
              />
              <div>
                <h3 className="text-xs font-extrabold uppercase text-gray-900">
                  Distribution sous-régionale
                </h3>
                <p className="text-[11px] text-gray-500 mt-1 leading-snug">
                  Transport, formalités douanières et livraison sur site. Une seule commande à
                  suivre.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DEMANDE EXPRESS */}
      <QuickQuoteForm />

      {/* DOMAINES D'INTERVENTION */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">
              Domaines d&apos;intervention
            </p>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-gray-900">
              Ce que nous <span className="text-[#FFC107]">sourçons</span>
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed mt-4">
              Cinq familles couvertes en permanence. Cette liste n&apos;est pas limitative : si
              votre besoin n&apos;y figure pas, décrivez-le, nous cherchons quand même.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link
              href="/contact?domaine=gros-oeuvre"
              className="group bg-white rounded-sm shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition"
            >
              <div
                className="h-40 bg-cover bg-center"
                style={{
                  backgroundImage: "url('/images/btp_gros_oeuvre.jpg')",
                }}
              ></div>
              <div className="p-5 border-t-4 border-[#FFC107]">
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                  01
                </p>
                <h3 className="text-sm font-extrabold uppercase text-gray-900 mt-1 group-hover:text-[#FFC107] transition">
                  Gros œuvre
                </h3>
                <p className="text-[12px] text-gray-500 mt-2 leading-snug">
                  Coffrage, ferraillage, bétonnières, échafaudages.
                </p>
              </div>
            </Link>

            <Link
              href="/contact?domaine=engins"
              className="group bg-white rounded-sm shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition"
            >
              <div
                className="h-40 bg-cover bg-center"
                style={{
                  backgroundImage: "url('/images/btp_heavy_machinery.jpg')",
                }}
              ></div>
              <div className="p-5 border-t-4 border-[#FFC107]">
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                  02
                </p>
                <h3 className="text-sm font-extrabold uppercase text-gray-900 mt-1 group-hover:text-[#FFC107] transition">
                  Engins et matériel lourd
                </h3>
                <p className="text-[12px] text-gray-500 mt-2 leading-snug">
                  Pelles, chargeuses, compacteurs, vérification de conformité.
                </p>
              </div>
            </Link>

            <Link
              href="/contact?domaine=outillage"
              className="group bg-white rounded-sm shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition"
            >
              <div
                className="h-40 bg-cover bg-center"
                style={{
                  backgroundImage: "url('/images/btp_outillage.jpg')",
                }}
              ></div>
              <div className="p-5 border-t-4 border-[#FFC107]">
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                  03
                </p>
                <h3 className="text-sm font-extrabold uppercase text-gray-900 mt-1 group-hover:text-[#FFC107] transition">
                  Outillage
                </h3>
                <p className="text-[12px] text-gray-500 mt-2 leading-snug">
                  Électroportatif, instruments de mesure, consommables.
                </p>
              </div>
            </Link>

            <Link
              href="/contact?domaine=second-oeuvre"
              className="group bg-white rounded-sm shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition"
            >
              <div
                className="h-40 bg-cover bg-center"
                style={{
                  backgroundImage: "url('/images/btp_gros_oeuvre.jpg')",
                }}
              ></div>
              <div className="p-5 border-t-4 border-[#FFC107]">
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                  04
                </p>
                <h3 className="text-sm font-extrabold uppercase text-gray-900 mt-1 group-hover:text-[#FFC107] transition">
                  Second œuvre
                </h3>
                <p className="text-[12px] text-gray-500 mt-2 leading-snug">
                  Plomberie, électricité, finitions et revêtements.
                </p>
              </div>
            </Link>

            <Link
              href="/contact?domaine=securite"
              className="group bg-white rounded-sm shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition"
            >
              <div
                className="h-40 bg-cover bg-center"
                style={{
                  backgroundImage: "url('/images/btp_securite.jpg')",
                }}
              ></div>
              <div className="p-5 border-t-4 border-[#FFC107]">
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                  05
                </p>
                <h3 className="text-sm font-extrabold uppercase text-gray-900 mt-1 group-hover:text-[#FFC107] transition">
                  Équipements de sécurité
                </h3>
                <p className="text-[12px] text-gray-500 mt-2 leading-snug">
                  Protection individuelle et collective, signalisation de chantier.
                </p>
              </div>
            </Link>

            <Link
              href="/contact"
              className="group bg-gray-900 rounded-sm shadow-sm overflow-hidden flex flex-col justify-center items-start p-8 hover:bg-black transition"
            >
              <p className="text-[11px] font-bold text-[#FFC107] uppercase tracking-widest">
                Autre besoin
              </p>
              <h3 className="text-lg font-black uppercase text-white mt-2 leading-tight">
                Votre matériel
                <br />
                n&apos;est pas listé ?
              </h3>
              <p className="text-[12px] text-gray-400 mt-3 leading-snug">
                Décrivez la fonction à couvrir, nous cherchons la référence.
              </p>
              <span className="mt-5 bg-[#FFC107] text-black font-extrabold text-xs uppercase px-5 py-2.5 rounded-sm">
                Nous écrire
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* COMMENT ÇA MARCHE */}
      <section
        className="relative bg-gray-900 text-white py-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(17,24,39,0.94), rgba(17,24,39,0.96)), url('/images/btp_logistique.jpg')",
        }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-[#FFC107] mb-2">
              Comment ça marche
            </p>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
              De votre besoin à votre chantier
            </h2>
            <p className="text-sm text-gray-400 leading-relaxed mt-4">
              Six étapes, un interlocuteur unique. Vous savez à chaque moment où en est votre
              commande.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-gray-800/70 border border-gray-700 rounded-sm p-6">
              <p className="text-3xl font-black text-[#FFC107]">01</p>
              <h3 className="text-sm font-extrabold uppercase mt-3">Expression du besoin</h3>
              <p className="text-[12.5px] text-gray-400 mt-2 leading-relaxed">
                Vous transmettez une référence, ou simplement la fonction à couvrir et les
                contraintes de votre chantier.
              </p>
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mt-4 pt-3 border-t border-gray-700">
                Attendu de vous : <span className="text-[#FFC107]">votre besoin</span>
              </p>
            </div>
            <div className="bg-gray-800/70 border border-gray-700 rounded-sm p-6">
              <p className="text-3xl font-black text-[#FFC107]">02</p>
              <h3 className="text-sm font-extrabold uppercase mt-3">Recherche du matériel</h3>
              <p className="text-[12.5px] text-gray-400 mt-2 leading-relaxed">
                Nous consultons notre réseau de fournisseurs, comparons les modèles et vérifions
                la conformité aux normes exigées.
              </p>
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mt-4 pt-3 border-t border-gray-700">
                Attendu de vous : <span className="text-[#FFC107]">rien</span>
              </p>
            </div>
            <div className="bg-gray-800/70 border border-gray-700 rounded-sm p-6">
              <p className="text-3xl font-black text-[#FFC107]">03</p>
              <h3 className="text-sm font-extrabold uppercase mt-3">Cotation</h3>
              <p className="text-[12.5px] text-gray-400 mt-2 leading-relaxed">
                Vous recevez un prix complet : matériel, transport, dédouanement et livraison.
                Sous 48 heures ouvrées.
              </p>
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mt-4 pt-3 border-t border-gray-700">
                Attendu de vous : <span className="text-[#FFC107]">votre retour</span>
              </p>
            </div>
            <div className="bg-gray-800/70 border border-gray-700 rounded-sm p-6">
              <p className="text-3xl font-black text-[#FFC107]">04</p>
              <h3 className="text-sm font-extrabold uppercase mt-3">Validation</h3>
              <p className="text-[12.5px] text-gray-400 mt-2 leading-relaxed">
                Vous validez la cotation et les modalités de règlement. La commande est passée
                auprès du fournisseur.
              </p>
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mt-4 pt-3 border-t border-gray-700">
                Attendu de vous : <span className="text-[#FFC107]">bon pour accord</span>
              </p>
            </div>
            <div className="bg-gray-800/70 border border-gray-700 rounded-sm p-6">
              <p className="text-3xl font-black text-[#FFC107]">05</p>
              <h3 className="text-sm font-extrabold uppercase mt-3">Acheminement</h3>
              <p className="text-[12.5px] text-gray-400 mt-2 leading-relaxed">
                Nous organisons le transport et prenons en charge les formalités douanières. Vous
                êtes tenu informé des étapes.
              </p>
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mt-4 pt-3 border-t border-gray-700">
                Attendu de vous : <span className="text-[#FFC107]">rien</span>
              </p>
            </div>
            <div className="bg-gray-800/70 border border-gray-700 rounded-sm p-6">
              <p className="text-3xl font-black text-[#FFC107]">06</p>
              <h3 className="text-sm font-extrabold uppercase mt-3">Livraison</h3>
              <p className="text-[12.5px] text-gray-400 mt-2 leading-relaxed">
                Le matériel est livré sur votre chantier et vérifié à réception. Nous restons
                joignables après la livraison.
              </p>
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mt-4 pt-3 border-t border-gray-700">
                Attendu de vous : <span className="text-[#FFC107]">réception</span>
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/comment-ca-marche"
              className="inline-flex bg-[#FFC107] hover:bg-yellow-500 text-black font-extrabold text-xs uppercase px-7 py-3.5 rounded-sm transition"
            >
              Voir le détail de la méthode
            </Link>
          </div>
        </div>
      </section>

      {/* POURQUOI KAYRO & NOS ENGAGEMENTS */}
      <section className="bg-gray-50 py-20 border-b border-gray-200/60">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">
              Pourquoi choisir KAYRO
            </p>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-gray-900">
              Importation classique <span className="text-[#FFC107]">vs KAYRO SERVICES</span>
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed mt-4">
              Acheter à l&apos;international ne devrait pas être un parcours du combattant.
              Découvrez la différence et ce sur quoi vous pouvez compter.
            </p>
          </div>

          {/* TABLEAU COMPARATIF */}
          <div className="max-w-5xl mx-auto overflow-x-auto mb-16 bg-white p-6 sm:p-8 rounded-sm shadow-sm border border-gray-200/80">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="py-4 px-6 text-xs font-black uppercase text-gray-500">Critère</th>
                  <th className="py-4 px-6 text-xs font-black uppercase text-gray-400 bg-gray-50">Importation traditionnelle</th>
                  <th className="py-4 px-6 text-xs font-black uppercase text-black bg-[#FFC107]/20 border-l-2 border-[#FFC107]">
                    Avec KAYRO SERVICES
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-xs font-medium text-gray-700">
                <tr>
                  <td className="py-4 px-6 font-bold text-gray-900">Interlocuteurs</td>
                  <td className="py-4 px-6 bg-gray-50 text-gray-500">4 (Fournisseur, Transitaire, Transporteur, Douane)</td>
                  <td className="py-4 px-6 bg-[#FFC107]/10 font-extrabold text-gray-900 border-l-2 border-[#FFC107]">
                    1 interlocuteur unique dédié
                  </td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-bold text-gray-900">Transparence du prix</td>
                  <td className="py-4 px-6 bg-gray-50 text-gray-500">Prix matériel seul, frais douaniers découverts à l&apos;arrivée</td>
                  <td className="py-4 px-6 bg-[#FFC107]/10 font-extrabold text-gray-900 border-l-2 border-[#FFC107]">
                    Prix global ferme (Matériel + Fret + Douanes)
                  </td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-bold text-gray-900">Responsabilité en cas de retard</td>
                  <td className="py-4 px-6 bg-gray-50 text-gray-500">Renvoi de balle systématique entre intermédiaires</td>
                  <td className="py-4 px-6 bg-[#FFC107]/10 font-extrabold text-gray-900 border-l-2 border-[#FFC107]">
                    KAYRO prend l&apos;entière responsabilité du suivi
                  </td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-bold text-gray-900">Identification du matériel</td>
                  <td className="py-4 px-6 bg-gray-50 text-gray-500">Nécessite de connaître la référence exacte du fabricant</td>
                  <td className="py-4 px-6 bg-[#FFC107]/10 font-extrabold text-gray-900 border-l-2 border-[#FFC107]">
                    Une simple fonction BTP à couvrir suffit
                  </td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-bold text-gray-900">Point de livraison</td>
                  <td className="py-4 px-6 bg-gray-50 text-gray-500">Abandon des conteneurs au port de débarquement</td>
                  <td className="py-4 px-6 bg-[#FFC107]/10 font-extrabold text-gray-900 border-l-2 border-[#FFC107]">
                    Livraison et contrôle directement sur votre chantier
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* NOS 4 ENGAGEMENTS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-sm shadow-sm border border-gray-200/80 p-6">
              <div className="w-10 h-10 bg-[#FFC107] rounded-sm flex items-center justify-center font-black text-black">
                01
              </div>
              <h3 className="text-xs font-extrabold uppercase text-gray-900 mt-4">Réactivité</h3>
              <p className="text-[12px] text-gray-500 mt-2 leading-snug">
                Une réponse à chaque demande, et une cotation sous 48 heures ouvrées.
              </p>
            </div>
            <div className="bg-white rounded-sm shadow-sm border border-gray-200/80 p-6">
              <div className="w-10 h-10 bg-[#FFC107] rounded-sm flex items-center justify-center font-black text-black">
                02
              </div>
              <h3 className="text-xs font-extrabold uppercase text-gray-900 mt-4">
                Réseau international
              </h3>
              <p className="text-[12px] text-gray-500 mt-2 leading-snug">
                Des fournisseurs identifiés sur plusieurs continents, pas un catalogue figé.
              </p>
            </div>
            <div className="bg-white rounded-sm shadow-sm border border-gray-200/80 p-6">
              <div className="w-10 h-10 bg-[#FFC107] rounded-sm flex items-center justify-center font-black text-black">
                03
              </div>
              <h3 className="text-xs font-extrabold uppercase text-gray-900 mt-4">Conformité</h3>
              <p className="text-[12px] text-gray-500 mt-2 leading-snug">
                Matériel vérifié avant expédition et conforme aux normes exigées sur les marchés
                publics.
              </p>
            </div>
            <div className="bg-white rounded-sm shadow-sm border border-gray-200/80 p-6">
              <div className="w-10 h-10 bg-[#FFC107] rounded-sm flex items-center justify-center font-black text-black">
                04
              </div>
              <h3 className="text-xs font-extrabold uppercase text-gray-900 mt-4">
                Jusqu&apos;au chantier
              </h3>
              <p className="text-[12px] text-gray-500 mt-2 leading-snug">
                Transport, dédouanement et livraison sur site. Pas d&apos;abandon à la frontière.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">
              Questions fréquentes
            </p>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-gray-900">
              Avant de nous <span className="text-[#FFC107]">écrire</span>
            </h2>
          </div>

          <FaqAccordion />
        </div>
      </section>

      {/* CTA FINAL */}
      <section
        className="relative bg-cover bg-center text-white py-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.72), rgba(0,0,0,0.78)), url('/images/btp_gros_oeuvre.jpg')",
        }}
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-300 mb-2">
            Démarrer
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black uppercase tracking-tight text-[#FFC107] leading-tight mb-5">
            Un chantier à équiper ? Parlons-en.
          </h2>
          <p className="text-sm md:text-base text-gray-200 max-w-2xl mx-auto leading-relaxed mb-8 font-medium">
            Décrivez votre besoin en deux lignes. Nous revenons vers vous avec une cotation
            complète sous 48 heures ouvrées.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="bg-[#FFC107] hover:bg-yellow-500 text-black font-extrabold text-xs uppercase px-7 py-3.5 rounded-sm transition"
            >
              Demander une cotation
            </Link>
            <a
              href="https://wa.me/2290197000000"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-white/80 hover:bg-white hover:text-black font-extrabold text-xs uppercase px-7 py-3 rounded-sm transition"
            >
              Écrire sur WhatsApp
            </a>
          </div>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 mt-8 text-xs font-bold uppercase tracking-wider text-gray-300">
            <a href="tel:+2290197000000" className="hover:text-[#FFC107] transition">
              +229 01 97 00 00 00
            </a>
            <a href="mailto:contact@kayro-services.com" className="hover:text-[#FFC107] transition">
              contact@kayro-services.com
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
