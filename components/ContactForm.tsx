"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";

const domaineMap: Record<string, string> = {
  "gros-oeuvre": "Gros œuvre",
  engins: "Engins et matériel lourd",
  outillage: "Outillage",
  "second-oeuvre": "Second œuvre",
  securite: "Équipements de sécurité",
};

function ContactFormInner() {
  const searchParams = useSearchParams();
  const domaineParam = searchParams.get("domaine") ?? "";

  // La key réinitialise le formulaire si le paramètre "domaine" change dans l'URL.
  return <ContactFormFields key={domaineParam} initialType={domaineMap[domaineParam] ?? ""} />;
}

function ContactFormFields({ initialType }: { initialType: string }) {
  const [formData, setFormData] = useState({
    nom: "",
    societe: "",
    tel: "",
    email: "",
    type: initialType,
    qte: "",
    lieu: "",
    delai: "",
    precisions: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-[#FFC107]/10 border border-[#FFC107] p-8 rounded-sm text-center space-y-4">
        <div className="w-12 h-12 bg-[#FFC107] text-black font-black text-2xl rounded-full flex items-center justify-center mx-auto">
          ✓
        </div>
        <h3 className="text-xl font-extrabold uppercase text-gray-900">
          Demande reçue avec succès !
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed max-w-md mx-auto">
          Merci <strong>{formData.nom}</strong>. Votre demande de cotation pour{" "}
          <strong>{formData.type || "votre équipement"}</strong> a bien été enregistrée.
          Notre équipe vous contactera au <strong>{formData.tel}</strong> sous 48 heures ouvrées.
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setFormData({
              nom: "",
              societe: "",
              tel: "",
              email: "",
              type: "",
              qte: "",
              lieu: "",
              delai: "",
              precisions: "",
            });
          }}
          className="bg-gray-900 hover:bg-black text-white text-xs font-extrabold uppercase px-6 py-3 rounded-sm transition cursor-pointer"
        >
          Soumettre une autre demande
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      <div>
        <label
          htmlFor="nom"
          className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2"
        >
          Nom et prénom <span className="text-[#FFC107]">*</span>
        </label>
        <input
          id="nom"
          type="text"
          required
          value={formData.nom}
          onChange={handleChange}
          className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-[#FFC107]"
        />
      </div>

      <div>
        <label
          htmlFor="societe"
          className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2"
        >
          Société
        </label>
        <input
          id="societe"
          type="text"
          value={formData.societe}
          onChange={handleChange}
          className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-[#FFC107]"
        />
      </div>

      <div>
        <label
          htmlFor="tel"
          className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2"
        >
          Téléphone / WhatsApp <span className="text-[#FFC107]">*</span>
        </label>
        <input
          id="tel"
          type="tel"
          required
          placeholder="+229 01 97 00 00 00"
          value={formData.tel}
          onChange={handleChange}
          className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-[#FFC107]"
        />
      </div>

      <div>
        <label
          htmlFor="email"
          className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2"
        >
          Adresse e-mail <span className="text-[#FFC107]">*</span>
        </label>
        <input
          id="email"
          type="email"
          required
          value={formData.email}
          onChange={handleChange}
          className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-[#FFC107]"
        />
      </div>

      <div>
        <label
          htmlFor="type"
          className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2"
        >
          Type d&apos;équipement <span className="text-[#FFC107]">*</span>
        </label>
        <select
          id="type"
          required
          value={formData.type}
          onChange={handleChange}
          className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm bg-white focus:outline-none focus:border-[#FFC107]"
        >
          <option value="">Sélectionnez une famille</option>
          <option>Gros œuvre</option>
          <option>Engins et matériel lourd</option>
          <option>Outillage</option>
          <option>Second œuvre</option>
          <option>Équipements de sécurité</option>
          <option>Autre — à préciser</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="qte"
          className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2"
        >
          Quantité souhaitée
        </label>
        <input
          id="qte"
          type="text"
          placeholder="Ex. 2 unités"
          value={formData.qte}
          onChange={handleChange}
          className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-[#FFC107]"
        />
      </div>

      <div>
        <label
          htmlFor="lieu"
          className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2"
        >
          Localisation du chantier <span className="text-[#FFC107]">*</span>
        </label>
        <input
          id="lieu"
          type="text"
          required
          placeholder="Ville, pays"
          value={formData.lieu}
          onChange={handleChange}
          className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-[#FFC107]"
        />
      </div>

      <div>
        <label
          htmlFor="delai"
          className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2"
        >
          Délai souhaité
        </label>
        <select
          id="delai"
          value={formData.delai}
          onChange={handleChange}
          className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm bg-white focus:outline-none focus:border-[#FFC107]"
        >
          <option value="">Sélectionnez un délai</option>
          <option>Dès que possible</option>
          <option>Sous 1 mois</option>
          <option>Sous 3 mois</option>
          <option>Non déterminé</option>
        </select>
      </div>

      <div className="sm:col-span-2">
        <label
          htmlFor="precisions"
          className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2"
        >
          Précisions
        </label>
        <textarea
          id="precisions"
          rows={5}
          value={formData.precisions}
          onChange={handleChange}
          placeholder="Décrivez la fonction à couvrir si vous n'avez pas de référence précise : puissance, capacité, conditions d'usage."
          className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-[#FFC107]"
        />
      </div>

      <div className="sm:col-span-2 flex flex-wrap items-center gap-4 pt-2">
        <button
          type="submit"
          className="bg-[#FFC107] hover:bg-yellow-500 text-black font-extrabold text-xs uppercase px-7 py-3.5 rounded-sm transition cursor-pointer"
        >
          Envoyer ma demande
        </button>
        <p className="text-[11px] text-gray-500 leading-snug">
          Les champs marqués <span className="text-[#FFC107] font-bold">*</span> sont
          obligatoires. Réponse sous 48 heures ouvrées.
        </p>
      </div>
    </form>
  );
}

export default function ContactForm() {
  return (
    <Suspense fallback={<div className="text-sm text-gray-500">Chargement du formulaire...</div>}>
      <ContactFormInner />
    </Suspense>
  );
}
