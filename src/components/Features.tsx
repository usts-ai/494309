import React from "react";
import { motion } from "framer-motion";
import { features } from "../data/webinars";

const icons = [
  "M4 6h16M4 12h10M4 18h14",
  "M12 3v18M5 9l7-4 7 4v10H5V9z",
  "M5 5h14v10H5zM8 19h8",
  "M12 12a4 4 0 100-8 4 4 0 000 8zM4 20a8 8 0 0116 0",
];

const Features: React.FC = () => {
  return (
    <section
      id="avantages"
      className="relative overflow-hidden bg-[#003366] py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-[#00C9FF]/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#FF6600]/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 max-w-2xl sm:mb-16"
        >
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#40E0D0]">
            Pourquoi Webora
          </p>
          <h2 className="font-[Syne] text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            Une expérience pensée pour captiver
          </h2>
          <p className="mt-3 text-base text-white/65 sm:text-lg">
            Du catalogue à la salle de live, chaque détail est conçu pour un
            parcours fluide, moderne et professionnel.
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -8, borderColor: "rgba(64,224,208,0.5)" }}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#00C9FF]/30 to-[#40E0D0]/20">
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6 stroke-[#40E0D0] stroke-2 fill-none"
                >
                  <path d={icons[i]} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="font-[Syne] text-lg font-bold text-white">
                {f.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                {f.text}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-14 overflow-hidden rounded-3xl border border-white/10 lg:mt-20"
        >
          <div className="grid lg:grid-cols-2">
            <div className="relative min-h-[240px] sm:min-h-[320px]">
              <img
                src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&q=80"
                alt="Équipe en session de formation"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#003366]/40 to-transparent" />
            </div>
            <div className="flex flex-col justify-center bg-[#0a2440] p-8 sm:p-10 lg:p-12">
              <h3 className="font-[Syne] text-2xl font-bold text-white sm:text-3xl">
                De l’inscription au replay, tout est fluide
              </h3>
              <ul className="mt-6 space-y-4">
                {[
                  "Création de compte et profil en quelques clics",
                  "Confirmation et rappels automatiques par email",
                  "Salle de diffusion live le jour J",
                  "Replay publié automatiquement après l’événement",
                ].map((step, idx) => (
                  <motion.li
                    key={step}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-start gap-3 text-sm text-white/75"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF6600] text-xs font-bold text-white">
                      {idx + 1}
                    </span>
                    {step}
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
