"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Accueil" },
    { href: "/services", label: "Nos Services" },
    { href: "/equipements", label: "Équipements" },
    { href: "/realisations", label: "Réalisations" },
    { href: "/a-propos", label: "À propos" },
  ];

  return (
    <header className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between border-b border-white/10 relative z-20">
      <div className="flex items-center gap-2">
        <Link
          href="/"
          className="bg-[#FFC107] text-black font-black text-2xl px-3 py-1 rounded-sm tracking-wider hover:bg-yellow-500 transition"
        >
          KAYRO
        </Link>
      </div>

      {/* Desktop Nav Links */}
      <nav className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-wider">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={
                isActive
                  ? "text-[#FFC107]"
                  : "hover:text-[#FFC107] transition text-white"
              }
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      {/* Desktop CTA */}
      <div className="hidden md:block">
        <Link
          href="/contact"
          className="bg-[#FFC107] hover:bg-yellow-500 text-black font-extrabold text-xs uppercase px-5 py-2.5 rounded-sm transition inline-block"
        >
          Obtenir un devis
        </Link>
      </div>

      {/* Mobile Hamburger Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden text-white p-2 focus:outline-none"
        aria-label="Toggle menu"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          {isOpen ? (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          )}
        </svg>
      </button>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-gray-900 border-b border-gray-800 p-6 flex flex-col gap-4 text-xs font-bold uppercase tracking-wider md:hidden shadow-xl z-50">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={
                  isActive
                    ? "text-[#FFC107]"
                    : "hover:text-[#FFC107] transition text-white"
                }
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/comment-ca-marche"
            onClick={() => setIsOpen(false)}
            className={
              pathname === "/comment-ca-marche"
                ? "text-[#FFC107]"
                : "hover:text-[#FFC107] transition text-white"
            }
          >
            Comment ça marche
          </Link>
          <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="bg-[#FFC107] hover:bg-yellow-500 text-black font-extrabold text-xs uppercase px-5 py-3 rounded-sm transition text-center mt-2"
          >
            Obtenir un devis
          </Link>
        </div>
      )}
    </header>
  );
}
