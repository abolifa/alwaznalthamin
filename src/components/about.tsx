"use client";
import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

export default function About() {
  return (
    <section
      id="about"
      className="w-full h-screen grid grid-cols-1 md:grid-cols-2 overflow-hidden"
    >
      {/* LEFT SIDE */}
      <div className="relative flex flex-col justify-center items-center px-10 py-20 bg-black/65 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/metal-texture.jpg')] bg-cover bg-center opacity-40 mix-blend-overlay" />
        <div className="absolute inset-0 bg-black/70" />

        <motion.img
          src="/meta/logo-white.png"
          className="relative z-10 w-52 md:w-64 mb-6 drop-shadow-[0_0_35px_rgba(255,0,0,0.45)]"
          variants={fadeUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        />

        <motion.h2
          className="relative z-10 text-3xl md:text-4xl font-black text-white mb-4"
          variants={fadeUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          من نحن
        </motion.h2>

        <motion.p
          className="relative z-10 max-w-lg text-gray-200 text-lg leading-relaxed text-center"
          variants={fadeUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          مرحباً بكم في شركة الوزن الثمين، شريككم الموثوق في جمع وبيع وتصدير
          مواد الخردة. تأسست الشركة على التزام بالاستدامة البيئية والتميز
          الصناعي، ونحن ملتزمون بتحويل الخردة إلى موارد قيمة مع الحفاظ على أعلى
          معايير الخدمة والنزاهة.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="flex items-center gap-2"
        >
          <a
            href="#services"
            className="relative z-10 mt-8 inline-block px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition"
          >
            اكتشف خدماتنا
          </a>
          <a
            href="#contact"
            className="relative z-10 mt-8 inline-block px-6 py-3 bg-transparent border-2 border-red-600 hover:border-red-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition"
          >
            تواصل معنا
          </a>
        </motion.div>
      </div>

      {/* RIGHT SIDE IMAGE */}
      <motion.div
        className="relative w-full h-full overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/about.jpg')" }}
        />

        <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/30 to-black/70" />
        <div className="absolute inset-0 bg-red-900/10 mix-blend-lighten" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            boxShadow:
              "inset 0 0 180px rgba(0,0,0,0.85), inset 0 0 80px rgba(0,0,0,0.7)",
          }}
        />
        <div className="absolute inset-0 opacity-[0.15] mix-blend-overlay bg-[url('/images/metal-texture.jpg')] bg-cover bg-center" />
      </motion.div>
    </section>
  );
}
