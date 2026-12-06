import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Mentions légales — KAYRO SERVICES",
  description:
    "Informations légales relatives au site kayro-services.com et traitement des données personnelles.",
};

export default function MentionsLegalesPage() {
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
            Mentions légales
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-[#FFC107] leading-tight mb-5">
            Mentions légales <span className="text-white">et confidentialité</span>
          </h1>
          <p className="text-sm md:text-base text-gray-200 max-w-3xl mx-auto leading-relaxed font-medium">
            Informations légales relatives au site kayro-services.com et traitement des données
            personnelles.
          </p>
        </div>
        <div className="max-w-7xl mx-auto px-6 pb-5">
          <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
            <Link href="/" className="hover:text-[#FFC107] transition">
              Accueil
            </Link>{" "}
            <span className="text-gray-600">/</span> Mentions légales
          </p>
        </div>
      </div>

      {/* MENTIONS LÉGALES */}
      <section className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">
              Informations légales
            </p>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-gray-900">
              Mentions <span className="text-[#FFC107]">légales</span>
            </h2>
          </div>

          <div className="space-y-4">
            <div className="bg-gray-50 border border-gray-100 rounded-sm p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <span className="bg-[#FFC107] text-black font-black text-sm w-9 h-9 rounded-sm flex items-center justify-center flex-shrink-0">
                  01
                </span>
                <div className="space-y-3">
                  <h2 className="text-base font-extrabold uppercase tracking-tight text-gray-900">
                    Éditeur du site
                  </h2>
                  <p className="text-[13.5px] text-gray-600 leading-relaxed">
                    <strong>KAYRO SERVICES</strong>
                  </p>
                  <p className="text-[13.5px] text-gray-600 leading-relaxed">
                    Sourcing, achat et distribution d&apos;équipements BTP
                  </p>
                  <p className="text-[13.5px] text-gray-600 leading-relaxed">
                    Siège social : Abomey-Calavi, République du Bénin
                  </p>
                  <p className="text-[13.5px] text-gray-600 leading-relaxed">
                    Numéro IFU / RCCM : à compléter
                  </p>
                  <p className="text-[13.5px] text-gray-600 leading-relaxed">
                    Téléphone : +229 01 97 00 00 00
                  </p>
                  <p className="text-[13.5px] text-gray-600 leading-relaxed">
                    E-mail : contact@kayro-services.com
                  </p>
                  <p className="text-[13.5px] text-gray-600 leading-relaxed">
                    Directeur de la publication : à compléter
                  </p>
                  <p className="text-[13.5px] text-gray-500 leading-relaxed italic">
                    KAYRO SERVICES est une entreprise fictive : ce site est un projet de démonstration
                    réalisé pour un portfolio. Les coordonnées indiquées ne sont pas réelles.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-100 rounded-sm p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <span className="bg-[#FFC107] text-black font-black text-sm w-9 h-9 rounded-sm flex items-center justify-center flex-shrink-0">
                  02
                </span>
                <div className="space-y-3">
                  <h2 className="text-base font-extrabold uppercase tracking-tight text-gray-900">
                    Hébergement
                  </h2>
                  <p className="text-[13.5px] text-gray-600 leading-relaxed">
                    Le site est hébergé par Hostinger International Ltd.
                  </p>
                  <p className="text-[13.5px] text-gray-600 leading-relaxed">
                    Les coordonnées complètes de l&apos;hébergeur figurent sur son site officiel.
                  </p>
                  <p className="text-[13.5px] text-gray-600 leading-relaxed">
                    Le compte d&apos;hébergement et le nom de domaine sont enregistrés au nom de
                    KAYRO SERVICES.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-100 rounded-sm p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <span className="bg-[#FFC107] text-black font-black text-sm w-9 h-9 rounded-sm flex items-center justify-center flex-shrink-0">
                  03
                </span>
                <div className="space-y-3">
                  <h2 className="text-base font-extrabold uppercase tracking-tight text-gray-900">
                    Propriété intellectuelle
                  </h2>
                  <p className="text-[13.5px] text-gray-600 leading-relaxed">
                    L&apos;ensemble des contenus présents sur ce site — textes, visuels, éléments
                    graphiques, structure et code — est protégé par le droit d&apos;auteur.
                  </p>
                  <p className="text-[13.5px] text-gray-600 leading-relaxed">
                    Toute reproduction, représentation ou diffusion, totale ou partielle, sans
                    autorisation écrite préalable de KAYRO SERVICES est interdite.
                  </p>
                  <p className="text-[13.5px] text-gray-600 leading-relaxed">
                    Les marques et logos de tiers éventuellement cités demeurent la propriété de
                    leurs titulaires respectifs.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-100 rounded-sm p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <span className="bg-[#FFC107] text-black font-black text-sm w-9 h-9 rounded-sm flex items-center justify-center flex-shrink-0">
                  04
                </span>
                <div className="space-y-3">
                  <h2 className="text-base font-extrabold uppercase tracking-tight text-gray-900">
                    Responsabilité
                  </h2>
                  <p className="text-[13.5px] text-gray-600 leading-relaxed">
                    Les informations publiées sur ce site sont fournies à titre indicatif. KAYRO
                    SERVICES s&apos;efforce d&apos;en assurer l&apos;exactitude et la mise à jour, sans
                    pouvoir garantir qu&apos;elles soient exemptes d&apos;erreur.
                  </p>
                  <p className="text-[13.5px] text-gray-600 leading-relaxed">
                    Les descriptions d&apos;équipements, les délais et les disponibilités mentionnés
                    ne constituent pas un engagement contractuel. Seule la cotation écrite remise au
                    client fait foi.
                  </p>
                  <p className="text-[13.5px] text-gray-600 leading-relaxed">
                    KAYRO SERVICES ne saurait être tenue responsable des dommages résultant d&apos;une
                    interruption du service ou de l&apos;utilisation des informations publiées.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-100 rounded-sm p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <span className="bg-[#FFC107] text-black font-black text-sm w-9 h-9 rounded-sm flex items-center justify-center flex-shrink-0">
                  05
                </span>
                <div className="space-y-3">
                  <h2 className="text-base font-extrabold uppercase tracking-tight text-gray-900">
                    Liens externes
                  </h2>
                  <p className="text-[13.5px] text-gray-600 leading-relaxed">
                    Ce site peut contenir des liens vers des sites tiers. KAYRO SERVICES
                    n&apos;exerce aucun contrôle sur leur contenu et décline toute responsabilité à leur
                    égard.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* POLITIQUE DE CONFIDENTIALITÉ */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">
              Données personnelles
            </p>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-gray-900">
              Politique de <span className="text-[#FFC107]">confidentialité</span>
            </h2>
          </div>

          <div className="space-y-4">
            <div className="bg-white border border-gray-100 rounded-sm p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <span className="bg-[#FFC107] text-black font-black text-sm w-9 h-9 rounded-sm flex items-center justify-center flex-shrink-0">
                  01
                </span>
                <div className="space-y-3">
                  <h2 className="text-base font-extrabold uppercase tracking-tight text-gray-900">
                    Données collectées
                  </h2>
                  <p className="text-[13.5px] text-gray-600 leading-relaxed">
                    Le formulaire de demande de devis collecte les informations suivantes : nom et
                    prénom, société, téléphone, adresse e-mail, type d&apos;équipement recherché,
                    quantité, localisation du chantier, délai souhaité et précisions libres.
                  </p>
                  <p className="text-[13.5px] text-gray-600 leading-relaxed">
                    Aucune donnée bancaire ni donnée sensible n&apos;est collectée par ce site.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-100 rounded-sm p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <span className="bg-[#FFC107] text-black font-black text-sm w-9 h-9 rounded-sm flex items-center justify-center flex-shrink-0">
                  02
                </span>
                <div className="space-y-3">
                  <h2 className="text-base font-extrabold uppercase tracking-tight text-gray-900">
                    Finalité du traitement
                  </h2>
                  <p className="text-[13.5px] text-gray-600 leading-relaxed">
                    Les données transmises sont utilisées exclusivement pour traiter votre
                    demande, établir une cotation et assurer le suivi commercial qui en découle.
                  </p>
                  <p className="text-[13.5px] text-gray-600 leading-relaxed">
                    Elles ne font l&apos;objet d&apos;aucune cession ni d&apos;aucune revente à des tiers.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-100 rounded-sm p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <span className="bg-[#FFC107] text-black font-black text-sm w-9 h-9 rounded-sm flex items-center justify-center flex-shrink-0">
                  03
                </span>
                <div className="space-y-3">
                  <h2 className="text-base font-extrabold uppercase tracking-tight text-gray-900">
                    Destinataires et conservation
                  </h2>
                  <p className="text-[13.5px] text-gray-600 leading-relaxed">
                    Les demandes sont reçues sur l&apos;adresse contact@kayro-services.com et traitées par
                    les personnes habilitées au sein de KAYRO SERVICES.
                  </p>
                  <p className="text-[13.5px] text-gray-600 leading-relaxed">
                    Les données sont conservées le temps nécessaire au traitement de la demande et à
                    la relation commerciale qui peut en résulter.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-100 rounded-sm p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <span className="bg-[#FFC107] text-black font-black text-sm w-9 h-9 rounded-sm flex items-center justify-center flex-shrink-0">
                  04
                </span>
                <div className="space-y-3">
                  <h2 className="text-base font-extrabold uppercase tracking-tight text-gray-900">
                    Vos droits
                  </h2>
                  <p className="text-[13.5px] text-gray-600 leading-relaxed">
                    Vous disposez d&apos;un droit d&apos;accès, de rectification et de suppression des
                    données vous concernant.
                  </p>
                  <p className="text-[13.5px] text-gray-600 leading-relaxed">
                    Toute demande peut être adressée à contact@kayro-services.com. Une réponse vous est
                    apportée dans un délai raisonnable.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-100 rounded-sm p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <span className="bg-[#FFC107] text-black font-black text-sm w-9 h-9 rounded-sm flex items-center justify-center flex-shrink-0">
                  05
                </span>
                <div className="space-y-3">
                  <h2 className="text-base font-extrabold uppercase tracking-tight text-gray-900">
                    Mesure d&apos;audience et cookies
                  </h2>
                  <p className="text-[13.5px] text-gray-600 leading-relaxed">
                    Ce site utilise un outil de mesure d&apos;audience destiné à comprendre la
                    fréquentation des pages et à améliorer le service.
                  </p>
                  <p className="text-[13.5px] text-gray-600 leading-relaxed">
                    Aucun cookie publicitaire n&apos;est déposé. Vous pouvez configurer votre
                    navigateur pour refuser les cookies ; certaines fonctionnalités peuvent alors
                    être dégradées.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <p className="text-[12px] text-gray-500 mt-8">Dernière mise à jour : août 2026.</p>
        </div>
      </section>
    </main>
  );
}
