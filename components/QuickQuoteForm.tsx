"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function QuickQuoteForm() {
  const [submitted, setSubmitted] = useState(false);
  const [eq, setEq] = useState("");
  const [tel, setTel] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (eq && tel) {
      setSubmitted(true);
    }
  };

  return (
    <section id="devis" className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5">
          <p className="text-xs font-bold uppercase tracking-widest text-[#FFC107] mb-2">
            Demande rapide
          </p>
          <h2 className="text-2xl font-black uppercase tracking-tight">
            Dites-nous ce qu&apos;il vous faut
          </h2>
          <p className="text-sm text-gray-400 mt-2 leading-relaxed">
            Une fonction suffit si vous n&apos;avez pas de référence précise. Réponse sous 48 heures ouvrées.
          </p>
        </div>
        
        {submitted ? (
          <div className="lg:col-span-7 bg-gray-800 p-6 rounded-sm text-center border border-[#FFC107]">
            <p className="text-[#FFC107] font-black text-base uppercase">
              Demande transmise avec succès !
            </p>
            <p className="text-sm text-gray-300 mt-2">
              Notre équipe analyse votre besoin ({eq}) et vous recontactera au {tel} sous 48h ouvrées.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setEq("");
                setTel("");
              }}
              className="mt-4 text-xs font-bold text-gray-400 underline uppercase"
            >
              Envoyer une autre demande
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-3 items-end"
          >
            <div>
              <label
                htmlFor="eq"
                className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2"
              >
                Équipement recherché
              </label>
              <input
                id="eq"
                type="text"
                required
                value={eq}
                onChange={(e) => setEq(e.target.value)}
                placeholder="Ex. compacteur 3 tonnes"
                className="w-full bg-gray-800 border border-gray-700 rounded-sm px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-[#FFC107]"
              />
            </div>
            <div>
              <label
                htmlFor="tel"
                className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2"
              >
                Téléphone ou WhatsApp
              </label>
              <input
                id="tel"
                type="tel"
                required
                value={tel}
                onChange={(e) => setTel(e.target.value)}
                placeholder="+229 01 97 00 00 00"
                className="w-full bg-gray-800 border border-gray-700 rounded-sm px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-[#FFC107]"
              />
            </div>
            <button
              type="submit"
              className="bg-[#FFC107] hover:bg-yellow-500 text-black font-extrabold text-xs uppercase px-7 py-3.5 rounded-sm transition cursor-pointer"
            >
              Envoyer
            </button>
            <p className="sm:col-span-3 text-[11px] text-gray-500 uppercase tracking-wider font-bold">
              Formulaire complet sur la page contact — 9 champs (
              <Link href="/contact" className="underline hover:text-[#FFC107]">
                accéder au formulaire
              </Link>
              )
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
