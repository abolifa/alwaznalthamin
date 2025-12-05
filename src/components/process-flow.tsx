"use client";
import { motion } from "framer-motion";

const steps = [
  { title: "الجمع", desc: "استقبال الخردة من مصادر متعددة." },
  { title: "الفرز", desc: "تصنيف المعادن حسب النوع والجودة." },
  { title: "المعالجة", desc: "تجهيز المعادن لتصبح مواد قابلة للتصنيع." },
  { title: "التصدير", desc: "إرسال المعادن المعالجة للأسواق العالمية." },
];

export default function ProcessFlow() {
  return (
    <section
      id="process-flow"
      className="relative w-full py-15 bg-[#121212] -mt-5 text-white overflow-hidden"
    >
      <div
        className="absolute left-1/2 top-[40%] -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] md:w-[1100px] md:h-[600px] rounded-full blur-3xl opacity-40"
        style={{
          background:
            "radial-gradient(circle at center, #555 0%, #2a2a2a 40%, #000 100%)",
        }}
      />

      <div className="absolute inset-0 bg-[url('/images/metal-texture.jpg')] opacity-[0.32] mix-blend-overlay" />

      <div className="relative z-10 container mx-auto px-6">
        <div className="relative max-w-2xl mx-auto">
          <div className="absolute left-1/2 -translate-x-1/2 w-2 h-full rounded-full overflow-visible">
            <div className="absolute w-full h-full bg-red-600/25 blur-xl" />

            <div className="absolute w-full h-full rounded-full bg-linear-to-b from-[#333] via-[#111] to-[#333]" />

            <motion.div
              className="absolute left-1/2 -translate-x-1/2 w-[3px] h-full bg-red-500 blur-xs opacity-60"
              animate={{ opacity: [0.2, 0.9, 0.2] }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
          </div>

          <div className="flex flex-col gap-28 mt-6">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                className={`relative flex items-center justify-center md:justify-start text-center gap-8 ${
                  i % 2 === 0 ? "flex-row" : "flex-row-reverse text-center"
                }`}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: i * 0.2 }}
                viewport={{ once: true }} // <— RUN ANIMATION ONCE
              >
                <div className="max-w-xs z-30">
                  <h3 className="text-2xl font-bold mb-2">{step.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{step.desc}</p>
                </div>

                {/* NODE — heartbeat removed */}
                <motion.div
                  className="absolute left-1/2 -translate-x-1/2 z-20"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }} // <— RUN ONCE
                >
                  <div className="absolute w-14 h-14 rounded-full bg-red-600/25 blur-2xl" />

                  <div className="absolute w-10 h-10 rounded-full bg-red-700/30 blur-xl" />

                  <div className="w-7 h-7 rounded-full bg-red-600 border-[3px] border-red-900 shadow-[0_0_28px_rgba(255,0,0,0.8)]" />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
