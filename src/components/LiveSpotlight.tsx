import React from "react";
import { motion } from "framer-motion";
import { speakers, webinars } from "../data/webinars";

const LiveSpotlight: React.FC = () => {
  const live = webinars.find((w) => w.status === "live")!;
  const hosts = speakers.filter((s) => live.speakerIds.includes(s.id));

  return (
    <section id="live" className="relative overflow-hidden bg-[#021526] py-20 sm:py-28">
      <div className="pointer-events-none absolute right-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-[#00C9FF]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-10 flex flex-col gap-3 sm:mb-14 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#FF5252]">
              En direct maintenant
            </p>
            <h2 className="font-[Syne] text-3xl font-bold text-white sm:text-4xl md:text-5xl">
              La salle est ouverte
            </h2>
          </div>
          <p className="max-w-md text-sm text-white/60 sm:text-base">
            Rejoignez le live HD, interagissez avec les intervenants et ne
            manquez aucun insight.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="group relative grid overflow-hidden rounded-3xl border border-white/10 bg-[#0a2440] lg:grid-cols-5"
        >
          <div className="relative lg:col-span-3">
            <div className="aspect-[16/10] overflow-hidden sm:aspect-[16/9]">
              <img
                src={live.image}
                alt={live.title}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#021526] via-transparent to-transparent" />
            <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-[#FF5252] px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-white shadow-lg sm:left-6 sm:top-6">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
              </span>
              Live · {live.viewers?.toLocaleString("fr-FR")} spectateurs
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-[#003366] shadow-[0_20px_50px_rgba(0,0,0,0.4)] sm:h-20 sm:w-20"
              >
                <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </motion.button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-2 lg:p-10">
            <div>
              <span className="inline-block rounded-full bg-[#00C9FF]/15 px-3 py-1 text-xs font-semibold text-[#40E0D0]">
                {live.theme}
              </span>
              <h3 className="mt-4 font-[Syne] text-xl font-bold leading-snug text-white sm:text-2xl">
                {live.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/65">
                {live.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-4 text-xs text-white/50">
                <span>{live.date}</span>
                <span>{live.time}</span>
                <span>{live.duration}</span>
              </div>
            </div>

            <div>
              <p className="mb-3 text-xs uppercase tracking-wider text-white/40">
                Intervenants
              </p>
              <div className="flex -space-x-3">
                {hosts.map((h) => (
                  <img
                    key={h.id}
                    src={h.avatar}
                    alt={h.name}
                    className="h-11 w-11 rounded-full border-2 border-[#0a2440] object-cover"
                  />
                ))}
              </div>
              <p className="mt-3 text-sm text-white/70">
                {hosts.map((h) => h.name).join(" · ")}
              </p>
              <motion.a
                href="#espace"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[#00C9FF] to-[#40E0D0] px-6 py-3.5 text-sm font-bold text-[#003366] sm:w-auto"
              >
                Entrer dans la salle
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LiveSpotlight;
