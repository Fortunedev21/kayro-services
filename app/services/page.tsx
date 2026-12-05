import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Nos services — KAYRO SERVICES",
  description:
    "Sourcing international, achat et négociation, logistique d'acheminement et conseil technique d'équipements BTP.",
};

export default function ServicesPage() {
  return (
    <main>
      {/* BANDEAU DE PAGE AVEC HEADER INTÉGRÉ */}
      <div
        className="relative bg-cover bg-center text-white"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.7)), url('/images/btp_heavy_machinery.jpg')",
        }}
      >
        <Navbar />

        <div className="max-w-5xl mx-auto px-6 text-center py-20 lg:py-28">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-300 mb-2">
            Nos services
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-[#FFC107] leading-tight mb-5">
            Ce que nous <span className="text-white">faisons pour vous</span>
          </h1>
          <p className="text-sm md:text-base text-gray-200 max-w-3xl mx-auto leading-relaxed font-medium">
            Quatre métiers qui couvrent l&apos;ensemble de la chaîne, de l&apos;identification du
            matériel jusqu&apos;à sa réception sur votre chantier.
          </p>
        </div>
        <div className="max-w-7xl mx-auto px-6 pb-5">
          <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
            <Link href="/" className="hover:text-[#FFC107] transition">
              Accueil
            </Link>{" "}
            <span className="text-gray-600">/</span> Nos services
          </p>
        </div>
      </div>

      {/* LISTE DES SERVICES */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          {/* Service 01 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/btp_gros_oeuvre.jpg"
                alt="Sourcing international"
                className="rounded-sm shadow-lg w-full h-[300px] object-cover"
              />
            </div>
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">
                Service 01
              </p>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-gray-900 mb-4">
                Sourcing international
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-5">
                Nous identifions l&apos;équipement qui correspond à votre besoin auprès de fabricants
                et de revendeurs agréés, en Europe, en Asie et dans la sous-région.
              </p>
              <ul className="space-y-2.5 mb-7">
                <li className="flex items-start gap-3">
                  <span className="text-[#FFC107] font-black text-sm leading-6 flex-shrink-0">
                    ›
                  </span>
                  <span className="text-[13px] text-gray-600 leading-relaxed">
                    Recherche à partir d&apos;une référence ou d&apos;une simple fonction à couvrir
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#FFC107] font-black text-sm leading-6 flex-shrink-0">
                    ›
                  </span>
                  <span className="text-[13px] text-gray-600 leading-relaxed">
                    Comparaison de plusieurs modèles et de plusieurs fournisseurs
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#FFC107] font-black text-sm leading-6 flex-shrink-0">
                    ›
                  </span>
                  <span className="text-[13px] text-gray-600 leading-relaxed">
                    Vérification de la disponibilité réelle avant toute proposition
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#FFC107] font-black text-sm leading-6 flex-shrink-0">
                    ›
                  </span>
                  <span className="text-[13px] text-gray-600 leading-relaxed">
                    Contrôle de conformité aux normes exigées sur les marchés publics
                  </span>
                </li>
              </ul>
              <Link
                href="/contact"
                className="inline-flex bg-[#FFC107] hover:bg-yellow-500 text-black font-extrabold text-xs uppercase px-6 py-3 rounded-sm transition"
              >
                Demander une cotation
              </Link>
            </div>
          </div>

          {/* Service 02 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 lg:order-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/btp_outillage.jpg"
                alt="Achat et négociation"
                className="rounded-sm shadow-lg w-full h-[300px] object-cover"
              />
            </div>
            <div className="lg:col-span-7 lg:order-1">
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">
                Service 02
              </p>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-gray-900 mb-4">
                Achat et négociation
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-5">
                Nous négocions directement auprès du fournisseur pour obtenir des conditions que vous
                n&apos;obtiendriez pas en commande unitaire.
              </p>
              <ul className="space-y-2.5 mb-7">
                <li className="flex items-start gap-3">
                  <span className="text-[#FFC107] font-black text-sm leading-6 flex-shrink-0">
                    ›
                  </span>
                  <span className="text-[13px] text-gray-600 leading-relaxed">
                    Négociation de tarifs usine auprès du fabricant
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#FFC107] font-black text-sm leading-6 flex-shrink-0">
                    ›
                  </span>
                  <span className="text-[13px] text-gray-600 leading-relaxed">
                    Cotation complète : matériel, transport, dédouanement
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#FFC107] font-black text-sm leading-6 flex-shrink-0">
                    ›
                  </span>
                  <span className="text-[13px] text-gray-600 leading-relaxed">
                    Aucun frais découvert à l&apos;arrivée
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#FFC107] font-black text-sm leading-6 flex-shrink-0">
                    ›
                  </span>
                  <span className="text-[13px] text-gray-600 leading-relaxed">
                    Conseil sur l&apos;arbitrage entre matériel neuf et reconditionné
                  </span>
                </li>
              </ul>
              <Link
                href="/contact"
                className="inline-flex bg-[#FFC107] hover:bg-yellow-500 text-black font-extrabold text-xs uppercase px-6 py-3 rounded-sm transition"
              >
                Demander une cotation
              </Link>
            </div>
          </div>

          {/* Service 03 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/btp_logistique.jpg"
                alt="Logistique d'acheminement"
                className="rounded-sm shadow-lg w-full h-[300px] object-cover"
              />
            </div>
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">
                Service 03
              </p>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-gray-900 mb-4">
                Logistique d&apos;acheminement
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-5">
                Le matériel acheté doit encore arriver. Nous prenons en charge tout ce qui sépare
                le fournisseur de votre chantier.
              </p>
              <ul className="space-y-2.5 mb-7">
                <li className="flex items-start gap-3">
                  <span className="text-[#FFC107] font-black text-sm leading-6 flex-shrink-0">
                    ›
                  </span>
                  <span className="text-[13px] text-gray-600 leading-relaxed">
                    Organisation du transport, maritime ou aérien selon l&apos;urgence
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#FFC107] font-black text-sm leading-6 flex-shrink-0">
                    ›
                  </span>
                  <span className="text-[13px] text-gray-600 leading-relaxed">
                    Formalités douanières et documents d&apos;importation
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#FFC107] font-black text-sm leading-6 flex-shrink-0">
                    ›
                  </span>
                  <span className="text-[13px] text-gray-600 leading-relaxed">
                    Suivi de l&apos;expédition et information à chaque étape
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#FFC107] font-black text-sm leading-6 flex-shrink-0">
                    ›
                  </span>
                  <span className="text-[13px] text-gray-600 leading-relaxed">
                    Livraison directe sur le site du chantier
                  </span>
                </li>
              </ul>
              <Link
                href="/contact"
                className="inline-flex bg-[#FFC107] hover:bg-yellow-500 text-black font-extrabold text-xs uppercase px-6 py-3 rounded-sm transition"
              >
                Demander une cotation
              </Link>
            </div>
          </div>

          {/* Service 04 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 lg:order-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/btp_heavy_machinery.jpg"
                alt="Conseil et accompagnement technique"
                className="rounded-sm shadow-lg w-full h-[300px] object-cover"
              />
            </div>
            <div className="lg:col-span-7 lg:order-1">
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">
                Service 04
              </p>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-gray-900 mb-4">
                Conseil et accompagnement technique
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-5">
                Choisir le bon matériel évite de payer deux fois. Nous vous aidons à arbitrer
                avant l&apos;achat, pas après.
              </p>
              <ul className="space-y-2.5 mb-7">
                <li className="flex items-start gap-3">
                  <span className="text-[#FFC107] font-black text-sm leading-6 flex-shrink-0">
                    ›
                  </span>
                  <span className="text-[13px] text-gray-600 leading-relaxed">
                    Analyse du besoin réel au regard des contraintes du chantier
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#FFC107] font-black text-sm leading-6 flex-shrink-0">
                    ›
                  </span>
                  <span className="text-[13px] text-gray-600 leading-relaxed">
                    Recommandation de capacité et de puissance adaptées
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#FFC107] font-black text-sm leading-6 flex-shrink-0">
                    ›
                  </span>
                  <span className="text-[13px] text-gray-600 leading-relaxed">
                    Information sur les pièces détachées et la maintenance
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#FFC107] font-black text-sm leading-6 flex-shrink-0">
                    ›
                  </span>
                  <span className="text-[13px] text-gray-600 leading-relaxed">
                    Disponibilité après la livraison pour toute question technique
                  </span>
                </li>
              </ul>
              <Link
                href="/contact"
                className="inline-flex bg-[#FFC107] hover:bg-yellow-500 text-black font-extrabold text-xs uppercase px-6 py-3 rounded-sm transition"
              >
                Demander une cotation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* DOMAINES COUVERTS */}
      <section className="bg-gray-50 py-20">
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
              className="group bg-white rounded-sm shadow-sm border border-gray-100 p-6 border-t-4 border-t-[#FFC107] hover:shadow-lg transition"
            >
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                01
              </p>
              <h3 className="text-sm font-extrabold uppercase text-gray-900 mt-1 group-hover:text-[#FFC107] transition">
                Gros œuvre
              </h3>
              <p className="text-[12px] text-gray-500 mt-2 leading-snug">
                Coffrage, ferraillage, bétonnières, échafaudages.
              </p>
            </Link>

            <Link
              href="/contact?domaine=engins"
              className="group bg-white rounded-sm shadow-sm border border-gray-100 p-6 border-t-4 border-t-[#FFC107] hover:shadow-lg transition"
            >
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                02
              </p>
              <h3 className="text-sm font-extrabold uppercase text-gray-900 mt-1 group-hover:text-[#FFC107] transition">
                Engins et matériel lourd
              </h3>
              <p className="text-[12px] text-gray-500 mt-2 leading-snug">
                Pelles, chargeuses, compacteurs, vérification de conformité.
              </p>
            </Link>

            <Link
              href="/contact?domaine=outillage"
              className="group bg-white rounded-sm shadow-sm border border-gray-100 p-6 border-t-4 border-t-[#FFC107] hover:shadow-lg transition"
            >
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                03
              </p>
              <h3 className="text-sm font-extrabold uppercase text-gray-900 mt-1 group-hover:text-[#FFC107] transition">
                Outillage
              </h3>
              <p className="text-[12px] text-gray-500 mt-2 leading-snug">
                Électroportatif, instruments de mesure, consommables.
              </p>
            </Link>

            <Link
              href="/contact?domaine=second-oeuvre"
              className="group bg-white rounded-sm shadow-sm border border-gray-100 p-6 border-t-4 border-t-[#FFC107] hover:shadow-lg transition"
            >
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                04
              </p>
              <h3 className="text-sm font-extrabold uppercase text-gray-900 mt-1 group-hover:text-[#FFC107] transition">
                Second œuvre
              </h3>
              <p className="text-[12px] text-gray-500 mt-2 leading-snug">
                Plomberie, électricité, finitions et revêtements.
              </p>
            </Link>

            <Link
              href="/contact?domaine=securite"
              className="group bg-white rounded-sm shadow-sm border border-gray-100 p-6 border-t-4 border-t-[#FFC107] hover:shadow-lg transition"
            >
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                05
              </p>
              <h3 className="text-sm font-extrabold uppercase text-gray-900 mt-1 group-hover:text-[#FFC107] transition">
                Équipements de sécurité
              </h3>
              <p className="text-[12px] text-gray-500 mt-2 leading-snug">
                Protection individuelle et collective, signalisation de chantier.
              </p>
            </Link>

            <Link
              href="/contact"
              className="group bg-gray-900 rounded-sm shadow-sm p-6 hover:bg-black transition"
            >
              <p className="text-[11px] font-bold text-[#FFC107] uppercase tracking-widest">
                Autre besoin
              </p>
              <h3 className="text-sm font-extrabold uppercase text-white mt-1">
                Votre matériel n&apos;est pas listé ?
              </h3>
              <p className="text-[12px] text-gray-400 mt-2 leading-snug">
                Décrivez la fonction à couvrir, nous cherchons la référence.
              </p>
              <span className="inline-flex mt-4 bg-[#FFC107] text-black font-extrabold text-[11px] uppercase px-4 py-2 rounded-sm">
                Nous écrire
              </span>
            </Link>
          </div>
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
