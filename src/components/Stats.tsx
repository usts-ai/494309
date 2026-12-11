import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { stats } from "../data/webinars";

const useCountUp = (target: number, active: boolean, duration = 1600) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    let frame: number;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, target, duration]);

  return value;
};

const StatItem: React.FC<{
  label: string;
  value: number;
  suffix: string;
  delay: number;
}> = ({ label, value, suffix, delay }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const count = useCountUp(value, inView);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="text-center"
    >
      <p className="font-[Syne] text-4xl font-extrabold text-white sm:text-5xl md:text-6xl">
        <span className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent">
          {count.toLocaleString("fr-FR")}
          {suffix}
        </span>
      </p>
      <p className="mt-2 text-sm text-white/60 sm:text-base">{label}</p>
    </motion.div>
  );
};

const Stats: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-[#021526] py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(0,201,255,0.12),transparent_45%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-6">
          {stats.map((s, i) => (
            <StatItem
              key={s.label}
              label={s.label}
              value={s.value}
              suffix={s.suffix}
              delay={i * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
