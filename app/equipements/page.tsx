"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";

interface EquipmentItem {
  id: string;
  name: string;
  category: "gros-oeuvre" | "engins" | "outillage" | "securite" | "energie";
  categoryLabel: string;
  image: string;
  type: "Neuf & Reconditionné" | "Neuf sur commande" | "Reconditionné certifié";
  specs: string[];
  description: string;
}

const equipmentList: EquipmentItem[] = [
  {
    id: "pelle-chenille-22t",
    name: "Pelle hydraulique sur chenilles 22T",
    category: "engins",
    categoryLabel: "Engins & Matériel lourd",
    image: "/images/btp_heavy_machinery.jpg",
    type: "Neuf & Reconditionné",
    specs: ["Moteur Turbo 120 kW", "Profondeur de fouille : 6.7m", "Norme CE / ISO BTP"],
    description: "Conçue pour le terrassement lourd et l'extraction sur chantiers routiers et de génie civil.",
  },
  {
    id: "compacteur-rouleau-12t",
    name: "Compacteur vibrant à rouleaux 12T",
    category: "engins",
    categoryLabel: "Engins & Matériel lourd",
    image: "/images/btp_compacteur.jpg",
    type: "Neuf sur commande",
    specs: ["Largeur de bille : 2.13m", "Fréquence de vibration réglable", "Cabine climatisée"],
    description: "Compactage efficace des sols, remblais et enrobés pour travaux routiers.",
  },
  {
    id: "groupe-electrogene-250kva",
    name: "Groupe électrogène industriel 250 kVA",
    category: "energie",
    categoryLabel: "Énergie & Logistique",
    image: "/images/btp_groupe_electrogene.jpg",
    type: "Neuf & Reconditionné",
    specs: ["Insonorisé 68 dB(A) à 7m", "Démarrage automatique ATS", "Réservoir grande autonomie"],
    description: "Alimentation continue ou de secours pour chantiers isolés et bases de vie.",
  },
  {
    id: "betonniere-centrale-fixe",
    name: "Bétonnière & centrale à béton de chantier",
    category: "gros-oeuvre",
    categoryLabel: "Gros œuvre",
    image: "/images/btp_gros_oeuvre.jpg",
    type: "Neuf sur commande",
    specs: ["Malaxeur à axe vertical", "Capacité 750L à 1500L", "Système de pesage numérique"],
    description: "Équipement pour la fabrication de béton de qualité supérieure directement sur site.",
  },
  {
    id: "outillage-electroportatif-pack",
    name: "Pack outillage électroportatif professionnel",
    category: "outillage",
    categoryLabel: "Outillage pro",
    image: "/images/btp_outillage.jpg",
    type: "Neuf sur commande",
    specs: ["Perforateurs SDS-Max, meuleuses 230mm", "Niveaux laser rotatifs 360°", "Mallettes antichoc industrielles"],
    description: "Gamme complète d'outils haute performance pour équipes de second œuvre et maçonnerie.",
  },
  {
    id: "equipements-securite-epi",
    name: "Kit complet d'Équipements de Sécurité (EPI)",
    category: "securite",
    categoryLabel: "Sécurité & Signalisation",
    image: "/images/btp_securite.jpg",
    type: "Neuf sur commande",
    specs: ["Casques EN 397 avec jugulaire", "Gilets rétro-réfléchissants classe 2", "Chaussures de sécurité S3"],
    description: "Dotation individuelle obligatoire et équipements de protection collective pour chantiers aux normes.",
  },
];

export default function EquipementsPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredEquipment =
    activeCategory === "all"
      ? equipmentList
      : equipmentList.filter((item) => item.category === activeCategory);

  return (
    <main>
      {/* BANDEAU HERO */}
      <div
        className="relative bg-cover bg-center text-white"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.75)), url('/images/btp_heavy_machinery.jpg')",
        }}
      >
        <Navbar />

        <div className="max-w-5xl mx-auto px-6 text-center py-20 lg:py-28">
          <p className="text-xs font-bold uppercase tracking-widest text-[#FFC107] mb-2">
            Matériels BTP sourçables
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white leading-tight mb-5">
            Catalogue <span className="text-[#FFC107]">& Équipements</span>
          </h1>
          <p className="text-sm md:text-base text-gray-200 max-w-3xl mx-auto leading-relaxed font-medium">
            Découvrez une sélection indicative d&apos;équipements sourçables par KAYRO SERVICES. Vous
            ne trouvez pas votre référence ? Décrivez-nous votre besoin, nous la cherchons pour
            vous.
          </p>
        </div>
        <div className="max-w-7xl mx-auto px-6 pb-5">
          <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
            <Link href="/" className="hover:text-[#FFC107] transition">
              Accueil
            </Link>{" "}
            <span className="text-gray-600">/</span> Catalogue d&apos;équipements
          </p>
        </div>
      </div>

      {/* CATALOGUE SECTION */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          {/* FILTRES CATEGORY */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {[
              { id: "all", label: "Tous les équipements" },
              { id: "engins", label: "Engins & Lourd" },
              { id: "gros-oeuvre", label: "Gros œuvre" },
              { id: "outillage", label: "Outillage pro" },
              { id: "securite", label: "Sécurité & EPI" },
              { id: "energie", label: "Énergie & Logistique" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`text-xs font-extrabold uppercase px-5 py-3 rounded-sm transition cursor-pointer ${
                  activeCategory === tab.id
                    ? "bg-[#FFC107] text-black shadow-sm"
                    : "bg-white text-gray-700 hover:bg-gray-200 border border-gray-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* GRID ÉQUIPEMENTS */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEquipment.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-sm border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
              >
                <div
                  className="h-52 bg-cover bg-center relative"
                  style={{ backgroundImage: `url('${item.image}')` }}
                >
                  <span className="absolute top-3 right-3 bg-gray-900/90 text-[#FFC107] text-[10px] font-extrabold uppercase px-3 py-1 rounded-sm">
                    {item.type}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                      {item.categoryLabel}
                    </p>
                    <h3 className="text-base font-extrabold uppercase text-gray-900 mt-1">
                      {item.name}
                    </h3>
                    <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                      {item.description}
                    </p>

                    <div className="mt-4 pt-4 border-t border-gray-100 space-y-1.5">
                      {item.specs.map((spec, i) => (
                        <p
                          key={i}
                          className="text-[11px] text-gray-500 font-medium flex items-center gap-2"
                        >
                          <span className="text-[#FFC107] font-black">✓</span> {spec}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2">
                    <Link
                      href={`/contact?domaine=${item.category}`}
                      className="block text-center bg-[#FFC107] hover:bg-yellow-500 text-black font-extrabold text-xs uppercase px-5 py-3 rounded-sm transition"
                    >
                      Demander une cotation
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* BANDEAU BESOIN SPÉCIFIQUE */}
          <div className="mt-16 bg-gray-900 text-white p-8 sm:p-10 rounded-sm flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#FFC107]">
                Besoin d&apos;une référence spécifique ?
              </p>
              <h3 className="text-xl font-black uppercase tracking-tight mt-1">
                Nous recherchons n&apos;importe quelle marque ou référence BTP
              </h3>
              <p className="text-xs text-gray-400 mt-2 max-w-2xl">
                Indiquez-nous les caractéristiques techniques souhaitées ou la fonction à
                remplir. Notre équipe de sourcing identifie l&apos;équipement adapté sous 48h.
              </p>
            </div>
            <Link
              href="/contact"
              className="bg-[#FFC107] hover:bg-yellow-500 text-black font-extrabold text-xs uppercase px-7 py-4 rounded-sm transition whitespace-nowrap"
            >
              Faire une demande personnalisée
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
