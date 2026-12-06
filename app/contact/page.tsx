import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact et demande de devis — KAYRO SERVICES",
  description:
    "Demandez votre cotation d'équipements BTP au Bénin et dans la sous-région. Réponse sous 48 heures ouvrées.",
};

export default function ContactPage() {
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
            Contact & devis
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-[#FFC107] leading-tight mb-5">
            Demandez <span className="text-white">votre cotation</span>
          </h1>
          <p className="text-sm md:text-base text-gray-200 max-w-3xl mx-auto leading-relaxed font-medium">
            Renseignez le formulaire ci-dessous, ou joignez-nous directement par téléphone ou
            WhatsApp. Réponse sous 48 heures ouvrées.
          </p>
        </div>
        <div className="max-w-7xl mx-auto px-6 pb-5">
          <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
            <Link href="/" className="hover:text-[#FFC107] transition">
              Accueil
            </Link>{" "}
            <span className="text-gray-600">/</span> Contact & devis
          </p>
        </div>
      </div>

      {/* FORMULAIRE + COORDONNÉES */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* FORMULAIRE */}
          <div className="lg:col-span-7 bg-white rounded-sm shadow-sm border border-gray-100 p-7 sm:p-9">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">
              Demande de devis
            </p>
            <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-gray-900 mb-6">
              Dites-nous ce qu&apos;il vous faut
            </h2>

            <ContactForm />
          </div>

          {/* COORDONNÉES */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-gray-900 text-white rounded-sm p-7">
              <p className="text-xs font-bold uppercase tracking-widest text-[#FFC107] mb-4">
                Nous joindre directement
              </p>
              <ul className="space-y-4 text-sm">
                <li>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                    Adresse
                  </p>
                  <p className="mt-1">Abomey-Calavi, République du Bénin</p>
                </li>
                <li>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                    Téléphone et WhatsApp
                  </p>
                  <a
                    href="tel:+2290197000000"
                    className="mt-1 block hover:text-[#FFC107] transition"
                  >
                    +229 01 97 00 00 00
                  </a>
                </li>
                <li>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                    E-mail
                  </p>
                  <a
                    href="mailto:contact@kayro-services.com"
                    className="mt-1 block hover:text-[#FFC107] transition"
                  >
                    contact@kayro-services.com
                  </a>
                </li>
                <li>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                    Horaires
                  </p>
                  <p className="mt-1">Lundi – Vendredi · 8h – 18h</p>
                </li>
              </ul>
              <a
                href="https://wa.me/2290197000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex mt-6 bg-[#FFC107] hover:bg-yellow-500 text-black font-extrabold text-xs uppercase px-6 py-3 rounded-sm transition"
              >
                Écrire sur WhatsApp
              </a>
            </div>

            <div className="bg-white rounded-sm shadow-sm border border-gray-100 p-7">
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">
                Vous n&apos;avez pas de référence ?
              </p>
              <p className="text-[13px] text-gray-600 leading-relaxed">
                C&apos;est le cas le plus fréquent. Décrivez la fonction à couvrir et les
                contraintes de votre chantier : l&apos;identification de la référence fait partie de
                notre travail.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
