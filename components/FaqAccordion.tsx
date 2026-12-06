"use client";

import React, { useState } from "react";

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items?: FaqItem[];
}

const defaultFaqs: FaqItem[] = [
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
];

export default function FaqAccordion({ items = defaultFaqs }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="space-y-3">
      {items.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className="bg-gray-50 border border-gray-100 rounded-sm p-5 transition"
          >
            <button
              type="button"
              onClick={() => toggle(idx)}
              className="w-full text-left cursor-pointer text-xs font-extrabold uppercase text-gray-900 flex justify-between items-center gap-4 focus:outline-none"
            >
              <span>{faq.question}</span>
              <span className="text-[#FFC107] text-lg font-black select-none">
                {isOpen ? "−" : "+"}
              </span>
            </button>
            {isOpen && (
              <p className="text-[13px] text-gray-600 leading-relaxed mt-3 pt-2 border-t border-gray-200/60">
                {faq.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
