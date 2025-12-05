import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

const mediaSequence = [
  { type: "image", src: "/images/4.jpg", duration: 10 },
  { type: "video", src: "/videos/hero.mp4", duration: 15 },
];

const Hero = () => {
  const [index, setIndex] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const timer = setTimeout(
      () => setIndex((p) => (p + 1) % mediaSequence.length),
      mediaSequence[index].duration * 1000
    );
    return () => clearTimeout(timer);
  }, [index]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const current = mediaSequence[index];

  return (
    <section
      id="hero"
      className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-black"
    >
      <AnimatePresence mode="wait">
        {current.type === "video" ? (
          <motion.video
            key={current.src}
            src={current.src}
            autoPlay
            muted
            playsInline
            preload="none"
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ opacity: 0, scale: 1.12 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.12 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
        ) : (
          <motion.div
            key={current.src}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${current.src})` }}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.08 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
        )}
      </AnimatePresence>

      <div className="absolute inset-0 bg-[url('/images/metal-texture.jpg')] bg-cover bg-center opacity-[0.65] mix-blend-overlay z-10" />

      <div className="absolute inset-0 bg-linear-to-b from-black/80 via-black/70 to-[#0a0a0a]/90 z-20" />

      <div
        className="absolute inset-0 z-30 opacity-40"
        style={{
          background:
            "radial-gradient(circle at center, rgba(255,255,255,0.15), transparent 70%)",
        }}
      />

      <div
        className="absolute inset-0 pointer-events-none z-40"
        style={{
          boxShadow:
            "inset 0 0 200px rgba(0,0,0,0.7), inset 0 -100px 200px rgba(0,0,0,0.8)",
        }}
      />

      <div className="relative z-50 w-full text-center px-6">
        <motion.img
          src="/meta/logo-white.png"
          className="mx-auto w-80 md:w-96 h-auto mb-6 drop-shadow-[0_0_45px_rgba(255,0,0,0.45)]"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
        />

        <motion.a
          href="#about"
          className="inline-block mt-7 px-10 py-4 rounded-full font-semibold text-white bg-red-600 hover:bg-red-700 transition-all shadow-[0_0_30px_rgba(255,0,0,0.35)] hover:shadow-[0_0_45px_rgba(255,0,0,0.6)]"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 1 }}
        >
          <div className="flex items-center gap-1">
            <span>اكتشف المزيد</span>
            <ChevronDown />
          </div>
        </motion.a>
      </div>

      <AnimatePresence>
        {!scrolled && (
          <motion.div
            key="scroll-indicator"
            className="absolute bottom-10 w-full flex justify-center z-50"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 1 }}
          >
            <div className="relative w-8 h-14 rounded-full border-2 border-white/60 flex justify-center items-start">
              <motion.div
                className="absolute top-3 w-2 h-2 bg-white rounded-full"
                animate={{ y: [0, 10, 0], opacity: [1, 0.4, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Hero;
