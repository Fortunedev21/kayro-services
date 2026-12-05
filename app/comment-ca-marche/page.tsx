import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import FaqAccordion, { FaqItem } from "@/components/FaqAccordion";

export const metadata = {
  title: "Comment ça marche — KAYRO SERVICES",
  description:
    "Six étapes pour acheminer votre matériel BTP de votre besoin à votre chantier avec un interlocuteur unique.",
};

const commentCaMarcheFaqs: FaqItem[] = [
  {
    question: "Faut-il connaître la référence exacte du matériel ?",
    answer:
      "Non. Décrivez la fonction à couvrir et les contraintes de votre chantier — puissance, capacité, conditions d'usage. L'identification de la référence fait partie de notre travail.",
  },
  {
    question: "Quelles zones desservez-vous ?",
    answer:
      "Le Bénin et la sous-région ouest-africaine. La livraison se fait directement sur votre chantier, transport et formalités douanières compris. Pour une destination précise, indiquez-la dans votre demande.",
  },
  {
    question: "Le prix annoncé est-il le prix final ?",
    answer:
      "La cotation intègre le matériel, le transport et le dédouanement. Vous ne découvrez pas de frais supplémentaires à l'arrivée.",
  },
  {
    question: "Proposez-vous de la location de matériel ?",
    answer:
      "Non. Notre activité porte sur la vente d'équipements neufs ou reconditionnés, selon votre budget et l'usage prévu.",
  },
  {
    question: "Quels sont les délais de livraison ?",
    answer:
      "Ils dépendent du matériel et de son origine. Le délai estimé vous est communiqué avec la cotation, avant tout engagement de votre part.",
  },
  {
    question: "Quelles sont les modalités de règlement ?",
    answer:
      "Elles sont précisées avec la cotation et validées avec vous avant que la commande ne soit passée auprès du fournisseur.",
  },
  {
    question: "Vendez-vous du matériel d'occasion ?",
    answer:
      "Nous proposons du neuf comme du reconditionné. L'arbitrage se fait selon votre budget et l'intensité d'usage prévue ; nous vous conseillons sur ce choix.",
  },
];

export default function CommentCaMarchePage() {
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
            Comment ça marche
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-[#FFC107] leading-tight mb-5">
            De votre besoin <span className="text-white">à votre chantier</span>
          </h1>
          <p className="text-sm md:text-base text-gray-200 max-w-3xl mx-auto leading-relaxed font-medium">
            Six étapes, un interlocuteur unique. Vous savez à chaque moment où en est votre
            commande et ce que l&apos;on attend de vous.
          </p>
        </div>
        <div className="max-w-7xl mx-auto px-6 pb-5">
          <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
            <Link href="/" className="hover:text-[#FFC107] transition">
              Accueil
            </Link>{" "}
            <span className="text-gray-600">/</span> Comment ça marche
          </p>
        </div>
      </div>

      {/* LES SIX ÉTAPES */}
      <section className="bg-white py-20">
        <div className="max-w-5xl mx-auto px-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 bg-gray-50 border border-gray-100 rounded-sm p-6 sm:p-8">
            <div className="sm:col-span-2">
              <p className="text-4xl font-black text-[#FFC107]">01</p>
            </div>
            <div className="sm:col-span-10">
              <h2 className="text-base font-extrabold uppercase tracking-tight text-gray-900">
                Expression du besoin
              </h2>
              <p className="text-[13.5px] text-gray-600 leading-relaxed mt-2">
                Vous nous transmettez une référence précise, ou simplement la fonction à couvrir
                et les contraintes de votre chantier : puissance, capacité, conditions d&apos;usage,
                volume de travail attendu.
              </p>
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mt-4 pt-3 border-t border-gray-200">
                Attendu de vous :{" "}
                <span className="text-gray-900">
                  votre besoin, par formulaire, téléphone ou WhatsApp
                </span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 bg-gray-50 border border-gray-100 rounded-sm p-6 sm:p-8">
            <div className="sm:col-span-2">
              <p className="text-4xl font-black text-[#FFC107]">02</p>
            </div>
            <div className="sm:col-span-10">
              <h2 className="text-base font-extrabold uppercase tracking-tight text-gray-900">
                Recherche du matériel
              </h2>
              <p className="text-[13.5px] text-gray-600 leading-relaxed mt-2">
                Nous consultons notre réseau de fournisseurs, comparons les modèles disponibles,
                vérifions la disponibilité réelle et contrôlons la conformité aux normes exigées.
              </p>
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mt-4 pt-3 border-t border-gray-200">
                Attendu de vous :{" "}
                <span className="text-gray-900">
                  rien — cette étape est entièrement à notre charge
                </span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 bg-gray-50 border border-gray-100 rounded-sm p-6 sm:p-8">
            <div className="sm:col-span-2">
              <p className="text-4xl font-black text-[#FFC107]">03</p>
            </div>
            <div className="sm:col-span-10">
              <h2 className="text-base font-extrabold uppercase tracking-tight text-gray-900">
                Cotation
              </h2>
              <p className="text-[13.5px] text-gray-600 leading-relaxed mt-2">
                Vous recevez un prix complet : matériel, transport, dédouanement et livraison, avec
                le délai estimé. Sous 48 heures ouvrées à compter de votre demande.
              </p>
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mt-4 pt-3 border-t border-gray-200">
                Attendu de vous :{" "}
                <span className="text-gray-900">votre retour sur la cotation</span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 bg-gray-50 border border-gray-100 rounded-sm p-6 sm:p-8">
            <div className="sm:col-span-2">
              <p className="text-4xl font-black text-[#FFC107]">04</p>
            </div>
            <div className="sm:col-span-10">
              <h2 className="text-base font-extrabold uppercase tracking-tight text-gray-900">
                Validation
              </h2>
              <p className="text-[13.5px] text-gray-600 leading-relaxed mt-2">
                Vous validez la cotation et les modalités de règlement. La commande est alors
                passée auprès du fournisseur retenu.
              </p>
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mt-4 pt-3 border-t border-gray-200">
                Attendu de vous :{" "}
                <span className="text-gray-900">
                  un bon pour accord écrit et le règlement convenu
                </span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 bg-gray-50 border border-gray-100 rounded-sm p-6 sm:p-8">
            <div className="sm:col-span-2">
              <p className="text-4xl font-black text-[#FFC107]">05</p>
            </div>
            <div className="sm:col-span-10">
              <h2 className="text-base font-extrabold uppercase tracking-tight text-gray-900">
                Acheminement
              </h2>
              <p className="text-[13.5px] text-gray-600 leading-relaxed mt-2">
                Nous organisons le transport, maritime ou aérien selon l&apos;urgence, et prenons en
                charge les formalités douanières. Vous êtes informé à chaque étape du parcours.
              </p>
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mt-4 pt-3 border-t border-gray-200">
                Attendu de vous :{" "}
                <span className="text-gray-900">rien — vous êtes tenu informé</span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 bg-gray-50 border border-gray-100 rounded-sm p-6 sm:p-8">
            <div className="sm:col-span-2">
              <p className="text-4xl font-black text-[#FFC107]">06</p>
            </div>
            <div className="sm:col-span-10">
              <h2 className="text-base font-extrabold uppercase tracking-tight text-gray-900">
                Livraison et réception
              </h2>
              <p className="text-[13.5px] text-gray-600 leading-relaxed mt-2">
                Le matériel est livré sur votre chantier et vérifié à réception avec vous. Nous
                restons joignables après la livraison pour toute question technique.
              </p>
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mt-4 pt-3 border-t border-gray-200">
                Attendu de vous :{" "}
                <span className="text-gray-900">la réception du matériel sur site</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DÉLAIS INDICATIFS */}
      <section
        className="relative bg-gray-900 text-white py-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(17,24,39,0.94), rgba(17,24,39,0.96)), url('/images/btp_logistique.jpg')",
        }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-[#FFC107] mb-2">
              Délais indicatifs
            </p>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
              Combien de temps faut-il compter ?
            </h2>
            <p className="text-sm text-gray-400 leading-relaxed mt-4">
              Ces ordres de grandeur ne valent pas engagement. Le délai ferme vous est communiqué
              avec la cotation, en fonction du matériel et de son origine.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-gray-800/70 border border-gray-700 rounded-sm p-6 text-center">
              <p className="text-3xl font-black text-[#FFC107]">48 h</p>
              <h3 className="text-xs font-extrabold uppercase mt-3">Cotation</h3>
              <p className="text-[12px] text-gray-400 mt-2 leading-relaxed">
                Heures ouvrées, à compter de la réception de votre demande complète.
              </p>
            </div>
            <div className="bg-gray-800/70 border border-gray-700 rounded-sm p-6 text-center">
              <p className="text-3xl font-black text-[#FFC107]">À confirmer</p>
              <h3 className="text-xs font-extrabold uppercase mt-3">Approvisionnement</h3>
              <p className="text-[12px] text-gray-400 mt-2 leading-relaxed">
                Variable selon la disponibilité du matériel chez le fournisseur.
              </p>
            </div>
            <div className="bg-gray-800/70 border border-gray-700 rounded-sm p-6 text-center">
              <p className="text-3xl font-black text-[#FFC107]">À confirmer</p>
              <h3 className="text-xs font-extrabold uppercase mt-3">Acheminement</h3>
              <p className="text-[12px] text-gray-400 mt-2 leading-relaxed">
                Dépend du mode de transport retenu et de la destination finale.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">
              Questions fréquentes
            </p>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-gray-900">
              Avant de nous <span className="text-[#FFC107]">écrire</span>
            </h2>
          </div>

          <FaqAccordion items={commentCaMarcheFaqs} />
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
