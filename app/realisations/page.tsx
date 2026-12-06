import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Nos réalisations & chantiers équipés — KAYRO SERVICES",
  description:
    "Découvrez les chantiers et projets approvisionnés par KAYRO SERVICES au Bénin et en Afrique de l'Ouest.",
};

interface ProjectItem {
  id: string;
  title: string;
  location: string;
  category: string;
  image: string;
  summary: string;
  challenge: string;
  solution: string;
  result: string;
}

const projects: ProjectItem[] = [
  {
    id: "chantier-routier-cotonou",
    title: "Aménagement Routier & Voirie Urbaine",
    location: "Cotonou, Bénin",
    category: "Engins Lourds",
    image: "/images/btp_compacteur.jpg",
    summary: "Fourniture d'une flotte de compacteurs 12T et d'une pelle hydraulique 22T pour des travaux d'asphaltage.",
    challenge: "Besoin urgent de matériels répondant aux normes des marchés publics sans subir les retards habituels des intermédiaires.",
    solution: "Sourcing direct chez le fabricant avec transport maritime express et dédouanement prioritaire pris en charge par KAYRO.",
    result: "Livraison effectuée sur le site du chantier en 22 jours et respect strict du budget initial sans aucun frais imprévu.",
  },
  {
    id: "immeuble-r6-porto-novo",
    title: "Construction Immeuble de Bureaux R+6",
    location: "Porto-Novo, Bénin",
    category: "Gros Œuvre",
    image: "/images/btp_gros_oeuvre.jpg",
    summary: "Sourcing et livraison de coffrages modulaires métalliques et de centrales à béton de chantier.",
    challenge: "Recherche de coffrages résistants de grande hauteur avec livraison échelonnée sur les étapes du coulage.",
    solution: "Identification d'un fabricant partenaire et organisation d'une chaîne logistique avec stockage temporaire sécurisé.",
    result: "Chantier livré dans les temps avec une qualité de coulage béton saluée par le bureau de contrôle.",
  },
  {
    id: "centrale-secours-industrielle",
    title: "Électrification de Base de Vie & Chantier",
    location: "Zone Industrielle, Bénin",
    category: "Énergie & Logistique",
    image: "/images/btp_groupe_electrogene.jpg",
    summary: "Fourniture et installation de 2 groupes électrogènes industriels de 250 kVA insonorisés.",
    challenge: "Alimenter un chantier à haute intensité énergétique en zone non raccordée au réseau électrique.",
    solution: "Sourcing de groupes neufs insonorisés avec armoire d'inversion automatique et réservoirs intégrés.",
    result: "Autonomie électrique garantie 24/7 pour le chantier et la base de vie des ingénieurs.",
  },
  {
    id: "dotation-epi-entreprise-btp",
    title: "Équipement de 150 Compagnons de Chantier",
    location: "Bénin & Sous-région",
    category: "Sécurité & Outillage",
    image: "/images/btp_securite.jpg",
    summary: "Fourniture de 150 kits de sécurité normés (Casques, gilets réfléchissants, chaussures S3, outillage pro).",
    challenge: "Uniformiser l'équipement de sécurité de l'ensemble des ouvriers conformément à la réglementation du travail.",
    solution: "Achat groupé négocié chez le fabricant pour obtenir des tarifs usine très compétitifs.",
    result: "100% des équipes équipées à temps pour l'inspection de conformité Hygiène & Sécurité.",
  },
];

export default function RealisationsPage() {
  return (
    <main>
      {/* BANDEAU HERO */}
      <div
        className="relative bg-cover bg-center text-white"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.75)), url('/images/btp_logistique.jpg')",
        }}
      >
        <Navbar />

        <div className="max-w-5xl mx-auto px-6 text-center py-20 lg:py-28">
          <p className="text-xs font-bold uppercase tracking-widest text-[#FFC107] mb-2">
            Preuves sur le terrain
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white leading-tight mb-5">
            Nos Réalisations <span className="text-[#FFC107]">& Chantiers</span>
          </h1>
          <p className="text-sm md:text-base text-gray-200 max-w-3xl mx-auto leading-relaxed font-medium">
            Découvrez des exemples concrets de chantiers approvisionnés et accompagnés par KAYRO
            SERVICES au Bénin et dans la sous-région.
          </p>
        </div>
        <div className="max-w-7xl mx-auto px-6 pb-5">
          <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
            <Link href="/" className="hover:text-[#FFC107] transition">
              Accueil
            </Link>{" "}
            <span className="text-gray-600">/</span> Réalisations
          </p>
        </div>
      </div>

      {/* RÉSULTATS CHIFFRÉS */}
      <section className="bg-gray-900 text-white py-12 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-3xl sm:text-4xl font-black text-[#FFC107]">100%</p>
            <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mt-1">
              Livraison sur chantier
            </p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-black text-[#FFC107]">48 h</p>
            <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mt-1">
              Délai de cotation garanti
            </p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-black text-[#FFC107]">0 €</p>
            <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mt-1">
              Frais cachés à l&apos;arrivée
            </p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-black text-[#FFC107]">1</p>
            <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mt-1">
              Interlocuteur unique
            </p>
          </div>
        </div>
      </section>

      {/* PROJETS DE RÉALISATIONS */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          {projects.map((project, idx) => (
            <div
              key={project.id}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-gray-50 border border-gray-100 rounded-sm p-6 sm:p-8 ${
                idx % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className={`lg:col-span-5 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="rounded-sm shadow-md w-full h-[320px] object-cover"
                />
              </div>

              <div className={`lg:col-span-7 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className="flex items-center gap-3 mb-2">
                  <span className="bg-[#FFC107] text-black font-extrabold text-[10px] uppercase px-3 py-1 rounded-sm">
                    {project.category}
                  </span>
                  <span className="text-xs text-gray-400 font-bold uppercase">
                    📍 {project.location}
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl font-black uppercase text-gray-900 mb-3">
                  {project.title}
                </h2>
                <p className="text-sm text-gray-700 font-medium mb-4">{project.summary}</p>

                <div className="space-y-3 pt-3 border-t border-gray-200">
                  <div>
                    <span className="text-[11px] font-extrabold uppercase text-gray-500 block">
                      Enjeu / Défi :
                    </span>
                    <p className="text-xs text-gray-600 mt-0.5">{project.challenge}</p>
                  </div>
                  <div>
                    <span className="text-[11px] font-extrabold uppercase text-[#FFC107] block">
                      Solution KAYRO :
                    </span>
                    <p className="text-xs text-gray-600 mt-0.5">{project.solution}</p>
                  </div>
                  <div>
                    <span className="text-[11px] font-extrabold uppercase text-gray-900 block">
                      Résultat :
                    </span>
                    <p className="text-xs font-bold text-gray-800 mt-0.5">{project.result}</p>
                  </div>
                </div>

                <div className="mt-6">
                  <Link
                    href="/contact"
                    className="inline-flex bg-gray-900 hover:bg-black text-white font-extrabold text-xs uppercase px-6 py-3 rounded-sm transition"
                  >
                    Un besoin similaire ? Contactez-nous
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA FINAL */}
      <section
        className="relative bg-cover bg-center text-white py-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.75), rgba(0,0,0,0.8)), url('/images/btp_gros_oeuvre.jpg')",
        }}
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#FFC107] mb-2">
            Votre chantier
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black uppercase tracking-tight text-white leading-tight mb-5">
            Confiez-nous l&apos;approvisionnement de votre matériel BTP
          </h2>
          <p className="text-sm md:text-base text-gray-200 max-w-2xl mx-auto leading-relaxed mb-8 font-medium">
            Du devis à la réception sur le terrain, nous gérons la recherche, la négociation et
            la logistique douanière pour vous.
          </p>
          <Link
            href="/contact"
            className="bg-[#FFC107] hover:bg-yellow-500 text-black font-extrabold text-xs uppercase px-8 py-4 rounded-sm transition inline-block"
          >
            Demander une cotation sous 48h
          </Link>
        </div>
      </section>
    </main>
  );
}
