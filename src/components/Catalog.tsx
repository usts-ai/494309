import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { speakers, themes, webinars, WebinarStatus } from "../data/webinars";

const statusLabel: Record<WebinarStatus, string> = {
  live: "En direct",
  "a-venir": "À venir",
  replay: "Replay",
};

const statusStyle: Record<WebinarStatus, string> = {
  live: "bg-[#FF5252] text-white",
  "a-venir": "bg-[#007BFF] text-white",
  replay: "bg-[#4CAF50] text-white",
};

const filters: Array<"Tous" | WebinarStatus> = ["Tous", "live", "a-venir", "replay"];

const Catalog: React.FC = () => {
  const [theme, setTheme] = useState("Tous");
  const [status, setStatus] = useState<"Tous" | WebinarStatus>("Tous");
  const [query, setQuery] = useState("");

  const list = useMemo(() => {
    return webinars.filter((w) => {
      const matchTheme = theme === "Tous" || w.theme === theme;
      const matchStatus = status === "Tous" || w.status === status;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        w.title.toLowerCase().includes(q) ||
        w.theme.toLowerCase().includes(q);
      return matchTheme && matchStatus && matchQuery;
    });
  }, [theme, status, query]);

  return (
    <section
      id="catalogue"
      className="relative bg-gradient-to-b from-[#f4f8fc] via-white to-[#eef7fb] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 max-w-2xl sm:mb-14"
        >
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#007BFF]">
            Catalogue
          </p>
          <h2 className="font-[Syne] text-3xl font-bold text-[#003366] sm:text-4xl md:text-5xl">
            Tous vos webinaires, en un regard
          </h2>
          <p className="mt-3 text-base text-[#333333]/75 sm:text-lg">
            À venir, en direct ou en replay — filtrez par thématique et trouvez
            votre prochaine session.
          </p>
        </motion.div>

        <div className="mb-8 flex flex-col gap-4">
          <div className="relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un webinaire, une thématique…"
              className="w-full rounded-2xl border border-[#003366]/10 bg-white px-5 py-3.5 pr-12 text-sm text-[#003366] shadow-sm outline-none transition focus:border-[#00C9FF] focus:ring-2 focus:ring-[#00C9FF]/25"
            />
            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#003366]/35">
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3-3" />
              </svg>
            </span>
          </div>

          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {filters.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setStatus(f)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    status === f
                      ? "bg-[#003366] text-white shadow-md"
                      : "bg-white text-[#003366]/70 ring-1 ring-[#003366]/10 hover:bg-[#003366]/5"
                  }`}
                >
                  {f === "Tous" ? "Tous" : statusLabel[f]}
                </button>
              ))}
            </div>

            <div className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {themes.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTheme(t)}
                  className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-medium transition ${
                    theme === t
                      ? "bg-gradient-to-r from-[#00C9FF] to-[#40E0D0] text-[#003366]"
                      : "bg-transparent text-[#003366]/55 hover:text-[#003366]"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((w) => {
              const hosts = speakers.filter((s) => w.speakerIds.includes(s.id));
              return (
                <motion.article
                  key={w.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                  whileHover={{ y: -6 }}
                  className="group overflow-hidden rounded-2xl bg-white shadow-[0_12px_40px_rgba(0,51,102,0.08)] ring-1 ring-[#003366]/06"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={w.image}
                      alt={w.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#003366]/70 via-transparent to-transparent opacity-80" />
                    <span
                      className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${statusStyle[w.status]}`}
                    >
                      {statusLabel[w.status]}
                    </span>
                    <span className="absolute bottom-3 right-3 rounded-full bg-black/40 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-sm">
                      {w.duration}
                    </span>
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#007BFF]">
                      {w.theme}
                    </p>
                    <h3 className="mt-1.5 font-[Syne] text-lg font-bold leading-snug text-[#003366]">
                      {w.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-[#333333]/65">
                      {w.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#003366]/06 pt-4">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="flex -space-x-2">
                          {hosts.slice(0, 2).map((h) => (
                            <img
                              key={h.id}
                              src={h.avatar}
                              alt={h.name}
                              className="h-8 w-8 rounded-full border-2 border-white object-cover"
                            />
                          ))}
                        </div>
                        <span className="truncate text-xs text-[#333333]/55">
                          {hosts[0]?.name}
                        </span>
                      </div>
                      <div className="shrink-0 text-right text-xs text-[#333333]/55">
                        <div>{w.date}</div>
                        <div>{w.time}</div>
                      </div>
                    </div>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="mt-4 w-full rounded-xl bg-[#003366] py-2.5 text-sm font-semibold text-white transition hover:bg-[#004080]"
                    >
                      {w.status === "replay"
                        ? "Voir le replay"
                        : w.status === "live"
                          ? "Rejoindre"
                          : "S’inscrire"}
                    </motion.button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {list.length === 0 && (
          <p className="py-16 text-center text-[#003366]/50">
            Aucun webinaire ne correspond à votre recherche.
          </p>
        )}
      </div>
    </section>
  );
};

export default Catalog;
