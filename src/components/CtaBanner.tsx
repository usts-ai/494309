import React from "react";
import { motion } from "framer-motion";

const CtaBanner: React.FC = () => {
  return (
    <section id="espace" className="relative overflow-hidden py-20 sm:py-28">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="Professionnels collaborant autour d’un écran"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#003366]/95 via-[#003366]/85 to-[#003366]/70" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-[Syne] text-3xl font-bold text-white sm:text-4xl md:text-5xl"
        >
          Créez votre espace et ne manquez plus aucun live
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="mx-auto mt-4 max-w-2xl text-base text-white/75 sm:text-lg"
        >
          Inscriptions, rappels, salle de visionnage et replays : tout est
          centralisé dans votre compte Webora.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <motion.a
            href="#catalogue"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex w-full items-center justify-center rounded-full bg-[#FF6600] px-8 py-3.5 text-base font-semibold text-white shadow-[0_16px_40px_rgba(255,102,0,0.4)] sm:w-auto"
          >
            Créer mon compte
          </motion.a>
          <motion.a
            href="#catalogue"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex w-full items-center justify-center rounded-full border border-white/35 bg-white/10 px-8 py-3.5 text-base font-semibold text-white backdrop-blur-md sm:w-auto"
          >
            Parcourir les replays
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default CtaBanner;
