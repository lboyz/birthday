import React, { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { Sparkles, ArrowDown } from "lucide-react";

const memories = [
  {
    year: "2023",
    title: "The Stellar Drift",
    text: "Di mana orbit kita pertama kali bersinggungan di luasnya semesta.",
    img: "/images/foto-2023.jpg",
  },
  {
    year: "2024",
    title: "Nebula Dreams",
    text: "Merasakan kehangatan jutaan bintang di setiap tawa yang kita bagi.",
    img: "/images/foto-2024.jpg",
  },
  {
    year: "2025",
    title: "Cosmic Gravity",
    text: "Semakin jauh melangkah, semakin kuat tarikan takdir menyatukan kita.",
    img: "/images/foto-2025.jpg",
  },
  {
    year: "2026",
    title: "The Ayu Supernova",
    text: "Hari ini, seluruh galaksi merayakan keindahan cahayamu, Kharisma.",
    img: "/images/foto-2026.jpg",
  },
];

// Komponen helper untuk animasi reveal teks yang premium
const RevealText = ({ children, delay = 0 }) => {
  return (
    <div className="text-reveal-container">
      <motion.span
        initial={{ y: "100%" }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
        className="block"
      >
        {children}
      </motion.span>
    </div>
  );
};

export default function App() {
  const finalSectionRef = useRef(null);
  const isFinalInView = useInView(finalSectionRef, {
    amount: 0.5,
    once: false,
  });

  return (
    <div className="relative min-h-screen bg-deep-void font-sans antialiased">
      {/* Background Layer */}
      <div className="fixed inset-0 z-0">
        <div className="space-stars"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_50%,_rgba(0,212,255,0.05)_0%,_transparent_50%)]"></div>
      </div>

      {/* 1. Hero Section (Ultra Minimalist) */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center z-10 px-4">
        <RevealText>
          <h2 className="text-space-blue tracking-[0.6em] uppercase text-xs mb-3 font-semibold">
            Memories Across Infinity
          </h2>
        </RevealText>
        <div className="text-reveal-container">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl md:text-8xl font-serif italic font-light leading-none"
          >
            Kharisma <span className="text-space-blue/90">Ayu</span>
          </motion.h1>
        </div>
        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="absolute bottom-12 flex flex-col items-center gap-2 text-white/40"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ArrowDown size={18} className="text-space-blue" />
        </motion.div>
      </section>

      {/* 2. Timeline Section (Immersive Parallax) */}
      <div className="relative z-10 max-w-7xl mx-auto py-20 px-6">
        {memories.map((m, i) => {
          // Setup Parallax untuk teks tahun belakang
          const ref = useRef(null);
          const { scrollYProgress } = useScroll({
            target: ref,
            offset: ["start end", "end start"],
          });
          const yYear = useTransform(
            scrollYProgress,
            [0, 1],
            ["-150px", "150px"],
          ); // Bergerak berlawanan

          return (
            <section
              key={i}
              ref={ref}
              className="min-h-screen flex items-center justify-center relative mb-40 md:mb-0"
            >
              {/* Year Background (Parallax Sempurna) */}
              <motion.h2
                style={{ y: yYear }}
                className="absolute text-[18rem] md:text-[30rem] font-bold text-space-blue/[0.03] z-0 select-none font-sans"
              >
                {m.year}
              </motion.h2>

              {/* Content Wrapper */}
              <div
                className={`flex flex-col ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} items-center gap-12 md:gap-20 z-10 w-full`}
              >
                {/* 3D Tilt Photo (Sangat Halus) */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: false, amount: 0.4 }}
                  transition={{ duration: 0.8 }}
                  className="flex-1 flex justify-center"
                >
                  <Tilt
                    tiltMaxAngleX={7}
                    tiltMaxAngleY={7}
                    perspective={1000}
                    glareEnable={true}
                    glareMaxOpacity={0.15}
                    glareColor="#ffffff"
                    glarePosition="all"
                    className="rounded-2xl shadow-2xl shadow-black/50"
                  >
                    <img
                      src={m.img}
                      alt={m.year}
                      className="w-72 h-96 md:w-96 md:h-[550px] object-cover rounded-2xl border border-white/10 grayscale hover:grayscale-0 transition-all duration-1000"
                    />
                  </Tilt>
                </motion.div>

                {/* Teks Deskripsi (Premium Reveal) */}
                <div className="flex-1 text-center md:text-left max-w-sm md:max-w-md px-4">
                  <RevealText delay={0.2}>
                    <h3 className="text-space-blue tracking-widest uppercase text-xs font-semibold mb-1">
                      {m.title}
                    </h3>
                  </RevealText>
                  <RevealText delay={0.3}>
                    <p className="text-3xl font-serif italic text-white/90 mb-5 leading-tight">
                      {m.year}
                    </p>
                  </RevealText>
                  <RevealText delay={0.4}>
                    <p className="text-base font-light text-blue-100/70 leading-relaxed">
                      {m.text}
                    </p>
                  </RevealText>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* 3. Final Wish Section (The Climax) */}
      <section
        ref={finalSectionRef}
        className="h-screen flex items-center justify-center relative z-10 px-4"
      >
        {/* Efek Cahaya Supernova saat Section ini terlihat */}
        <motion.div
          animate={{ opacity: isFinalInView ? 1 : 0 }}
          transition={{ duration: 2 }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(0,212,255,0.1)_0%,_transparent_70%)] pointer-events-none"
        ></motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isFinalInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
          className="glass-card-premium p-12 md:p-16 rounded-3xl text-center max-w-xl mx-auto shadow-2xl relative border border-space-blue/20"
        >
          {/* Animated Glow Border Manual */}
          <div className="absolute inset-0 rounded-3xl border-2 border-space-blue animate-pulse opacity-20"></div>

          <Sparkles
            className="mx-auto mb-6 text-space-blue"
            size={32}
            strokeWidth={1}
          />
          <h3 className="text-space-blue tracking-[0.3em] uppercase text-xs mb-3 font-semibold">
            Infinity & Beyond
          </h3>
          <h2 className="text-4xl md:text-5xl font-serif italic mb-6 leading-tight">
            My Dearest, Kharisma Ayu
          </h2>
          <p className="text-base font-light leading-relaxed text-blue-50/80 mb-8 px-2">
            Di antara triliunan orbit di semesta ini, aku bersyukur gravitasi
            takdir mempertemukan kita. Kaulah keajaiban terindah dalam kosmoku.
            Semoga tahun 2026 ini membawa kebahagiaan setinggi bintang-bintang.
          </p>
          <motion.p
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="text-4xl"
          >
            💙
          </motion.p>
        </motion.div>
      </section>
    </div>
  );
}
