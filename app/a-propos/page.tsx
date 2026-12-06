import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "À propos — KAYRO SERVICES",
  description:
    "Sourcing, achat et distribution d'équipements BTP au Bénin et dans la sous-région ouest-africaine.",
};

export default function AProposPage() {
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
            À propos
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-[#FFC107] leading-tight mb-5">
            KAYRO <span className="text-white">SERVICES</span>
          </h1>
          <p className="text-sm md:text-base text-gray-200 max-w-3xl mx-auto leading-relaxed font-medium">
            Sourcing, achat et distribution d&apos;équipements BTP au Bénin et dans la sous-région
            ouest-africaine.
          </p>
        </div>
        <div className="max-w-7xl mx-auto px-6 pb-5">
          <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
            <Link href="/" className="hover:text-[#FFC107] transition">
              Accueil
            </Link>{" "}
            <span className="text-gray-600">/</span> À propos
          </p>
        </div>
      </div>

      {/* QUI NOUS SOMMES */}
      <section className="relative bg-gray-50 py-20 overflow-hidden">
        <div
          className="absolute inset-0 opacity-5 pointer-events-none bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1400')",
          }}
        ></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
                Qui nous sommes
              </p>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-gray-900">
                Un interlocuteur,{" "}
                <span className="text-[#FFC107]">pas un intermédiaire de plus</span>
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                Acheter du matériel BTP à l&apos;international, c&apos;est jongler entre un
                fournisseur, un transitaire, un transporteur et un déclarant en douane. Chacun
                renvoie vers l&apos;autre dès qu&apos;un délai glisse, et l&apos;entreprise qui a un
                chantier à tenir se retrouve à arbitrer entre quatre interlocuteurs.
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">
                KAYRO SERVICES prend la chaîne entière en charge. Nous identifions le matériel
                auprès de fabricants et de revendeurs agréés, négocions le prix, organisons
                l&apos;acheminement et les formalités douanières, et livrons sur votre site. Du
                premier échange à la réception, vous parlez à la même personne.
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">
                Notre métier n&apos;est pas la vente sur stock. C&apos;est le sourcing sur commande :
                nous partons de votre besoin réel, pas d&apos;un catalogue à écouler.
              </p>
            </div>
            <div className="lg:col-span-5 flex justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/btp_heavy_machinery.jpg"
                alt="Matériel BTP KAYRO"
                className="rounded-sm shadow-lg max-h-[420px] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* NOS ENGAGEMENTS */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">
              Notre vision
            </p>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-gray-900">
              Ce que nous nous <span className="text-[#FFC107]">engageons à tenir</span>
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed mt-4">
              Nous ne promettons pas l&apos;impossible. Nous tenons ce qui est écrit ci-dessous, et
              nous vous le disons quand un délai ou un prix ne peut pas être garanti.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gray-50 rounded-sm shadow-sm border border-gray-100 p-6">
              <div className="w-10 h-10 bg-[#FFC107] rounded-sm flex items-center justify-center font-black text-black">
                01
              </div>
              <h3 className="text-xs font-extrabold uppercase text-gray-900 mt-4">Réactivité</h3>
              <p className="text-[12px] text-gray-500 mt-2 leading-snug">
                Une réponse à chaque demande, et une cotation sous 48 heures ouvrées.
              </p>
            </div>
            <div className="bg-gray-50 rounded-sm shadow-sm border border-gray-100 p-6">
              <div className="w-10 h-10 bg-[#FFC107] rounded-sm flex items-center justify-center font-black text-black">
                02
              </div>
              <h3 className="text-xs font-extrabold uppercase text-gray-900 mt-4">
                Transparence
              </h3>
              <p className="text-[12px] text-gray-500 mt-2 leading-snug">
                Un prix complet dès la cotation : matériel, transport, dédouanement. Pas de frais
                découverts à l&apos;arrivée.
              </p>
            </div>
            <div className="bg-gray-50 rounded-sm shadow-sm border border-gray-100 p-6">
              <div className="w-10 h-10 bg-[#FFC107] rounded-sm flex items-center justify-center font-black text-black">
                03
              </div>
              <h3 className="text-xs font-extrabold uppercase text-gray-900 mt-4">Conformité</h3>
              <p className="text-[12px] text-gray-500 mt-2 leading-snug">
                Matériel vérifié avant expédition et conforme aux normes exigées sur les marchés
                publics.
              </p>
            </div>
            <div className="bg-gray-50 rounded-sm shadow-sm border border-gray-100 p-6">
              <div className="w-10 h-10 bg-[#FFC107] rounded-sm flex items-center justify-center font-black text-black">
                04
              </div>
              <h3 className="text-xs font-extrabold uppercase text-gray-900 mt-4">
                Suivi jusqu&apos;au bout
              </h3>
              <p className="text-[12px] text-gray-500 mt-2 leading-snug">
                Une présence à la réception sur votre chantier, et un contact maintenu après la
                livraison.
              </p>
            </div>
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
