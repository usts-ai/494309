import React from "react";
import { motion } from "framer-motion";
import { speakers } from "../data/webinars";

const Speakers: React.FC = () => {
  return (
    <section
      id="intervenants"
      className="relative bg-[#f4f8fc] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center sm:mb-16"
        >
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#007BFF]">
            Intervenants
          </p>
          <h2 className="font-[Syne] text-3xl font-bold text-[#003366] sm:text-4xl md:text-5xl">
            Des experts qui inspirent
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-[#333333]/70">
            Des profils reconnus pour animer des sessions riches, concrètes et
            mémorables.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {speakers.map((s, i) => (
            <motion.article
              key={s.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.55 }}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-3xl bg-white shadow-[0_16px_50px_rgba(0,51,102,0.1)]"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={s.avatar}
                  alt={s.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#003366] via-[#003366]/40 to-transparent opacity-90 transition group-hover:opacity-95" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="font-[Syne] text-xl font-bold text-white">
                  {s.name}
                </h3>
                <p className="mt-1 text-sm text-[#40E0D0]">{s.role}</p>
                <p className="text-xs text-white/60">{s.company}</p>
                <motion.span
                  initial={{ width: 0 }}
                  whileInView={{ width: "40%" }}
                  viewport={{ once: true }}
                  className="mt-3 block h-0.5 bg-gradient-to-r from-[#00C9FF] to-[#FF6600]"
                />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Speakers;
