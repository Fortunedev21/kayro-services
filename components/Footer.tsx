import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-6 pt-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">
          <div>
            <Link
              href="/"
              className="bg-[#FFC107] text-black font-black text-2xl px-3 py-1 rounded-sm tracking-wider inline-block hover:bg-yellow-500 transition"
            >
              KAYRO
            </Link>
            <p className="text-[13px] leading-relaxed mt-5 max-w-[34ch]">
              KAYRO SERVICES — sourcing, achat et distribution d&apos;équipements BTP au Bénin et dans la sous-région.
            </p>
          </div>
          <div>
            <h4 className="text-[11px] font-extrabold uppercase tracking-widest text-[#FFC107] mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-[13px]">
              <li>
                <Link href="/" className="hover:text-[#FFC107] transition">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/a-propos" className="hover:text-[#FFC107] transition">
                  À propos
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#FFC107] transition">
                  Nos services
                </Link>
              </li>
              <li>
                <Link href="/equipements" className="hover:text-[#FFC107] transition">
                  Équipements
                </Link>
              </li>
              <li>
                <Link href="/realisations" className="hover:text-[#FFC107] transition">
                  Réalisations
                </Link>
              </li>
              <li>
                <Link href="/comment-ca-marche" className="hover:text-[#FFC107] transition">
                  Comment ça marche
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#FFC107] transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-[11px] font-extrabold uppercase tracking-widest text-[#FFC107] mb-4">
              Domaines
            </h4>
            <ul className="space-y-2.5 text-[13px]">
              <li>
                <Link href="/contact?domaine=gros-oeuvre" className="hover:text-[#FFC107] transition">
                  Gros œuvre
                </Link>
              </li>
              <li>
                <Link href="/contact?domaine=engins" className="hover:text-[#FFC107] transition">
                  Engins et matériel lourd
                </Link>
              </li>
              <li>
                <Link href="/contact?domaine=outillage" className="hover:text-[#FFC107] transition">
                  Outillage
                </Link>
              </li>
              <li>
                <Link href="/contact?domaine=second-oeuvre" className="hover:text-[#FFC107] transition">
                  Second œuvre
                </Link>
              </li>
              <li>
                <Link href="/contact?domaine=securite" className="hover:text-[#FFC107] transition">
                  Équipements de sécurité
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-[11px] font-extrabold uppercase tracking-widest text-[#FFC107] mb-4">
              Contact
            </h4>
            <ul className="space-y-2.5 text-[13px]">
              <li>Abomey-Calavi, Bénin</li>
              <li>
                <a href="tel:+2290197000000" className="hover:text-[#FFC107] transition">
                  +229 01 97 00 00 00
                </a>
              </li>
              <li>
                <a href="mailto:contact@kayro-services.com" className="hover:text-[#FFC107] transition">
                  contact@kayro-services.com
                </a>
              </li>
              <li>Lun – Ven · 8h – 18h</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 py-5 flex flex-wrap justify-between gap-3 text-[11px] text-gray-500">
          <span>© 2026 KAYRO SERVICES — Tous droits réservés</span>
          <Link href="/mentions-legales" className="hover:text-[#FFC107] transition">
            Mentions légales
          </Link>
        </div>
      </div>
    </footer>
  );
}
