import React, { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { Sparkles, ArrowDown } from "lucide-react";

const memories = [
  {
    year: "2023",
    title: "The Stellar Drift",
    text: "Awal dari perjalanan kecil yang tanpa sadar menjadi bagian paling indah dalam hidupku.",
    img: "/images/video-2023.mp4",
    videoProps: {
      autoPlay: true,
      muted: true,
      loop: true,
      playsInline: true,
    },
  },
  {
    year: "2024",
    title: "Nebula Bloom",
    text: "Perlahan, kebersamaan kita tumbuh menjadi cerita yang selalu ingin kuulang setiap harinya.",
    img: "/images/foto-2024.jpg",
  },
  {
    year: "2025",
    title: "Cosmic Gravity",
    text: "Bukan lagi tentang bagaimana semuanya dimulai, tapi tentang bagaimana aku ingin terus melangkah bersamamu.",
    img: "/images/foto-2025.jpeg",
  },
  {
    year: "2026",
    title: "The Ayu Supernova",
    text: "Hari ini, seluruh galaksi merayakan keindahan cahayamu.",
    img: "/images/video-2026.mp4",
    videoProps: {
      autoPlay: true,
      muted: true,
      loop: true,
      playsInline: true,
    },
  },
];

const RevealText = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0, margin: "0px 0px -50px 0px" }}
    transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
  >
    {children}
  </motion.div>
);

const MemoryCard = ({ m, i }) => {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const yYear = useTransform(scrollYProgress, [0, 1], ["-120px", "120px"]);

  const imgOpacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    [0.4, 1, 1, 0.4],
  );

  return (
    <section
      ref={ref}
      style={{
        perspective: "1200px",
      }}
      className="min-h-screen flex items-center justify-center relative mb-40 md:mb-0"
    >
      {/* YEAR */}
      <motion.h2
        style={{ y: yYear }}
        animate={{
          opacity: [0.08, 0.14, 0.08],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute text-[15rem] md:text-[28rem] font-bold text-space-blue/20 blur-[0.5px] z-0 select-none pointer-events-none font-sans"
        aria-hidden="true"
      >
        {m.year}
      </motion.h2>

      {/* CONTENT */}
      <div
        className={`flex flex-col ${
          i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
        } items-center gap-12 md:gap-20 z-10 w-full`}
      >
        {/* MEDIA */}
        <motion.div
          style={{ opacity: imgOpacity }}
          initial={{
            opacity: 0,
            rotateX: 8,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            rotateX: 0,
            y: 0,
          }}
          viewport={{ once: false, amount: 0.35 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 flex justify-center"
        >
          <Tilt
            tiltMaxAngleX={6}
            tiltMaxAngleY={6}
            perspective={1200}
            glareEnable
            glareMaxOpacity={0.12}
            glareColor="#00d4ff"
            glarePosition="all"
            className="rounded-2xl shadow-[0_25px_80px_rgba(0,0,0,0.55)] hover:shadow-[0_25px_100px_rgba(0,212,255,0.2)] transition-all duration-700"
          >
            <div className="relative">
              {/* GLOW */}
              <div className="absolute -inset-6 bg-space-blue/10 blur-3xl rounded-full opacity-40" />

              {m.videoProps ? (
                <video
                  src={m.img}
                  autoPlay={m.videoProps.autoPlay}
                  muted={m.videoProps.muted}
                  loop={m.videoProps.loop}
                  playsInline={m.videoProps.playsInline}
                  className="w-72 h-96 md:w-96 md:h-[520px] object-cover rounded-2xl border border-white/10 grayscale hover:grayscale-0 transition-all duration-1000"
                />
              ) : (
                <img
                  src={m.img}
                  alt={`Memory ${m.year}`}
                  loading="lazy"
                  className="w-72 h-96 md:w-96 md:h-[520px] object-cover rounded-2xl border border-white/10 grayscale hover:grayscale-0 transition-all duration-1000"
                />
              )}

              {/* OVERLAY */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-deep-void/40 via-transparent to-transparent pointer-events-none" />
            </div>
          </Tilt>
        </motion.div>

        {/* TEXT */}
        <div className="flex-1 text-center md:text-left max-w-sm md:max-w-md px-4">
          <RevealText delay={0.1}>
            <h3 className="text-space-blue tracking-widest uppercase text-xs font-semibold mb-2">
              {m.title}
            </h3>
          </RevealText>

          <RevealText delay={0.25}>
            <p className="text-base font-light text-white/80 leading-relaxed mt-2">
              {m.text}
            </p>
          </RevealText>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 h-px bg-gradient-to-r from-space-blue/50 to-transparent origin-left hidden md:block"
          />
        </div>
      </div>
    </section>
  );
};

export default function App() {
  const finalSectionRef = useRef(null);

  const isFinalInView = useInView(finalSectionRef, {
    amount: 0.4,
    once: false,
  });

  return (
    <div className="relative min-h-screen bg-deep-void font-sans antialiased">
      {/* BACKGROUND */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* ROTATING GLOW */}
        <motion.div
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 120,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(circle at center, #00d4ff 0%, transparent 35%)",
          }}
        />

        {/* STARS */}
        <div className="space-stars" aria-hidden="true" />

        {/* PULSE GLOW */}
        <motion.div
          animate={{
            scale: [1, 1.08, 1],
            opacity: [0.7, 1, 0.7],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_40%_50%,_rgba(0,212,255,0.06)_0%,_transparent_55%)]"
        />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,_rgba(0,100,255,0.04)_0%,_transparent_40%)]" />

        {/* FILM GRAIN */}
        <div
          className="absolute inset-0 opacity-[0.025] mix-blend-soft-light"
          style={{
            backgroundImage:
              "url('https://grainy-gradients.vercel.app/noise.svg')",
          }}
        />
      </div>

      {/* HERO */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center z-10 px-4">
        <RevealText>
          <h2 className="text-space-blue tracking-[0.6em] uppercase text-xs mb-4 font-semibold">
            Memories Across Infinity
          </h2>
        </RevealText>

        <div className="text-reveal-container">
          <motion.h1
            initial={{ y: "120%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl md:text-8xl font-serif italic font-light leading-none tracking-tight drop-shadow-[0_0_30px_rgba(255,255,255,0.08)]"
          >
            Kharisma{" "}
            <span className="text-space-blue/90 relative inline-block">
              Ayu
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: 0.8,
                  delay: 1.2,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="absolute -bottom-1 left-0 right-0 h-px bg-space-blue/50 origin-left"
              />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="mt-6 text-sm md:text-base tracking-[0.25em] uppercase text-white/40"
          >
            A Journey Written Among The Stars
          </motion.p>
        </div>

        {/* SCROLL */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-12 flex flex-col items-center gap-2 text-white/35"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              repeat: Infinity,
              duration: 2.2,
              ease: "easeInOut",
            }}
          >
            <ArrowDown size={16} className="text-space-blue" />
          </motion.div>
        </motion.div>
      </section>

      {/* TIMELINE */}
      <div className="relative z-10 max-w-7xl mx-auto py-20 px-6">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 h-full w-px bg-gradient-to-b from-transparent via-space-blue/30 to-transparent hidden md:block" />

        {memories.map((m, i) => (
          <MemoryCard key={m.year} m={m} i={i} />
        ))}
      </div>

      {/* FINAL SECTION */}
      <section
        ref={finalSectionRef}
        className="h-screen flex items-center justify-center relative z-10 px-4"
      >
        {/* SUPERNOVA */}
        <motion.div
          animate={{ opacity: isFinalInView ? 1 : 0 }}
          transition={{ duration: 2.5 }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(0,212,255,0.09)_0%,_transparent_65%)] pointer-events-none"
        />

        {/* FLOATING PARTICLES */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(18)].map((_, i) => {
            const randomX = Math.random() * 80 - 40;
            const randomLeft = Math.random() * 100;
            const randomBottom = Math.random() * 30;
            const randomDelay = Math.random() * 5;
            const randomDuration = 4 + Math.random() * 4;

            return (
              <motion.span
                key={i}
                className="absolute w-1 h-1 bg-space-blue rounded-full"
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                animate={{
                  opacity: [0, 0.8, 0],
                  y: [-20, -120],
                  x: [0, randomX],
                }}
                transition={{
                  duration: randomDuration,
                  repeat: Infinity,
                  delay: randomDelay,
                }}
                style={{
                  left: `${randomLeft}%`,
                  bottom: `${randomBottom}%`,
                }}
              />
            );
          })}
        </div>

        {/* CARD */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isFinalInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{
            duration: 1.2,
            delay: 0.4,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="glass-card-premium backdrop-blur-2xl bg-white/[0.03] p-6 md:p-10 rounded-3xl max-w-6xl mx-auto shadow-2xl relative overflow-hidden"
        >
          {/* BORDER */}
          <div className="absolute inset-0 rounded-3xl border border-space-blue/25 animate-pulse-slow" />

          <div className="absolute inset-0 rounded-3xl border border-white/5" />

          <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
            {/* VIDEO */}
            <div className="w-full md:w-[380px] flex-shrink-0 relative">
              <video
                src="/images/video-loop.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-[260px] md:h-[420px] object-cover rounded-2xl border border-white/10 shadow-[0_0_40px_rgba(0,212,255,0.18)] scale-[1.02] hover:scale-[1.04] transition-all duration-[4000ms]"
              />

              {/* VIDEO OVERLAY */}
              {/* <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/40 via-transparent to-space-blue/10 pointer-events-none" /> */}
            </div>

            {/* TEXT */}
            <div className="flex-1 text-center md:text-left">
              <motion.div
                animate={
                  isFinalInView
                    ? {
                        rotate: [0, 15, -10, 0],
                        scale: [1, 1.15, 1],
                      }
                    : {}
                }
                transition={{
                  duration: 1.5,
                  delay: 0.8,
                }}
              >
                <Sparkles
                  className="mx-auto md:mx-0 mb-6 text-space-blue"
                  size={30}
                  strokeWidth={1.2}
                />
              </motion.div>

              <h3 className="text-space-blue tracking-[0.3em] uppercase text-xs mb-3 font-semibold">
                Infinity &amp; Beyond
              </h3>

              <h2 className="text-4xl md:text-5xl font-serif italic mb-6 leading-tight text-white/95 drop-shadow-[0_0_18px_rgba(0,212,255,0.18)]">
                My Dearest,{" "}
                <span className="text-space-blue/90">Kharisma Ayu</span>
              </h2>

              <p className="text-sm md:text-base font-light leading-relaxed text-blue-50/75 mb-8">
                Di antara triliunan orbit di semesta ini, aku bersyukur
                gravitasi takdir mempertemukan kita. Kamulah cahaya paling indah
                yang hadir dalam perjalananku. Semoga tahun 2026 ini membawa
                kebahagiaan setinggi bintang-bintang.
              </p>

              <motion.p
                animate={{ scale: [1, 1.15, 1] }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                  ease: "easeInOut",
                }}
                className="text-4xl select-none"
                aria-label="Hati biru"
              >
                💙
              </motion.p>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
