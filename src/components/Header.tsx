import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "Catalogue", href: "#catalogue" },
  { label: "En direct", href: "#live" },
  { label: "Intervenants", href: "#intervenants" },
  { label: "Pourquoi Webora", href: "#avantages" },
];

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#003366]/90 backdrop-blur-xl shadow-[0_8px_40px_rgba(0,51,102,0.35)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#top" className="group flex items-center gap-2">
          <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#00C9FF] to-[#40E0D0]">
            <span className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-gradient-to-br from-[#FF6600] to-[#00C9FF]" />
            <span className="relative font-[Syne] text-sm font-bold text-white">W</span>
          </span>
          <span className="font-[Syne] text-xl font-bold tracking-tight text-white sm:text-2xl">
            Webora
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onMouseEnter={() => setHovered(link.href)}
              onMouseLeave={() => setHovered(null)}
              className="relative px-3 py-2 text-sm font-medium text-white/80 transition-colors hover:text-white lg:px-4"
            >
              {link.label}
              <motion.span
                className="absolute bottom-1 left-3 right-3 h-[2px] origin-left rounded-full bg-gradient-to-r from-[#00C9FF] to-[#40E0D0]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: hovered === link.href ? 1 : 0 }}
                transition={{ duration: 0.25 }}
              />
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#espace"
            className="text-sm font-medium text-white/80 transition hover:text-white"
          >
            Connexion
          </a>
          <motion.a
            href="#catalogue"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-full bg-[#FF6600] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(255,102,0,0.35)] transition hover:bg-[#ff7a26]"
          >
            S’inscrire
          </motion.a>
        </div>

        <button
          type="button"
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-white/20 md:hidden"
        >
          <span
            className={`block h-0.5 w-5 bg-white transition ${open ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`block h-0.5 w-5 bg-white transition ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-0.5 w-5 bg-white transition ${open ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 bg-[#003366]/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-base font-medium text-white/90 hover:bg-white/10"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#espace"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-full bg-[#FF6600] px-4 py-3 text-center font-semibold text-white"
              >
                S’inscrire gratuitement
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
