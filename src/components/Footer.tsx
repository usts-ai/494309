import React from "react";
import { motion } from "framer-motion";

const columns = [
  {
    title: "Plateforme",
    links: ["Catalogue", "En direct", "Replays", "Espace personnel"],
  },
  {
    title: "Entreprise",
    links: ["À propos", "Intervenants", "Tarifs", "Contact"],
  },
  {
    title: "Légal",
    links: ["Mentions légales", "Confidentialité", "RGPD", "Cookies"],
  },
];

const socials = [
  { name: "LinkedIn", path: "M4 9h4v12H4zm2-6a2 2 0 110 4 2 2 0 010-4zm5 6h3.5v1.7h.05C15.2 9.5 16.6 9 18.2 9c3.4 0 4.8 2.2 4.8 5.6V21h-4v-5.5c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21H11V9z" },
  { name: "X", path: "M4 4l6.5 8.2L4.3 20h2.3l5-6.1L16.5 20H20l-6.8-8.6L19.5 4h-2.3l-4.6 5.6L7.5 4H4z" },
  { name: "YouTube", path: "M21.6 7.2a2.7 2.7 0 00-1.9-1.9C17.9 5 12 5 12 5s-5.9 0-7.7.3A2.7 2.7 0 002.4 7.2 28 28 0 002 12a28 28 0 00.4 4.8 2.7 2.7 0 001.9 1.9C6.1 19 12 19 12 19s5.9 0 7.7-.3a2.7 2.7 0 001.9-1.9A28 28 0 0022 12a28 28 0 00-.4-4.8zM10 15.5v-7l6 3.5-6 3.5z" },
];

const Footer: React.FC = () => {
  return (
    <footer className="relative overflow-hidden bg-[#021526] text-white">
      <div className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-[#00C9FF]/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-[#FF6600]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <a href="#top" className="inline-flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#00C9FF] to-[#40E0D0] font-[Syne] text-sm font-bold">
                W
              </span>
              <span className="font-[Syne] text-2xl font-bold">Webora</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
              La plateforme professionnelle pour découvrir, diffuser et revivre
              vos webinaires — en direct ou en replay.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.name}
                  href="#footer"
                  aria-label={s.name}
                  whileHover={{ y: -4, scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition hover:border-[#00C9FF]/50 hover:bg-[#00C9FF]/15 hover:text-white"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                    <path d={s.path} />
                  </svg>
                </motion.a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="font-[Syne] text-sm font-bold uppercase tracking-wider text-[#40E0D0]">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#footer"
                      className="group relative inline-block text-sm text-white/65 transition hover:text-white"
                    >
                      {link}
                      <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-gradient-to-r from-[#00C9FF] to-[#40E0D0] transition-all duration-300 group-hover:w-full" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-white/45">
            © 2026 Webora — Tous droits réservés
          </p>
          <p className="text-xs text-white/45">
            Données protégées · Hébergement sécurisé · Diffusion HLS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
