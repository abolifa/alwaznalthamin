"use client";
import { motion } from "framer-motion";
import {
  FaFilter,
  FaTruckLoading,
  FaRecycle,
  FaWarehouse,
} from "react-icons/fa";

const services = [
  {
    title: "شراء الخردة",
    desc: "جمع وشراء مختلف أنواع الخردة المعدنية.",
    icon: <FaWarehouse size={28} />,
  },
  {
    title: "الفرز",
    desc: "فرز المعادن واستخلاص المواد الأعلى قيمة.",
    icon: <FaFilter size={28} />,
  },
  {
    title: "المعالجة",
    desc: "تحويل المعادن الخام إلى مواد قابلة للبيع.",
    icon: <FaRecycle size={28} />,
  },
  {
    title: "التصدير",
    desc: "تصدير المواد المعالجة للأسواق العالمية.",
    icon: <FaTruckLoading size={28} />,
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 25 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

export default function Services() {
  return (
    <section
      id="services"
      className="relative w-full py-36 bg-[#121212] text-white overflow-hidden"
    >
      {/* METALLIC OVAL */}
      <div
        className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] md:w-[1100px] md:h-[600px] rounded-full blur-3xl opacity-40"
        style={{
          background:
            "radial-gradient(circle at center, #555 0%, #2a2a2a 40%, #000 100%)",
        }}
      />

      {/* TEXTURE */}
      <div className="absolute inset-0 bg-[url('/images/metal-texture.jpg')] opacity-[0.35] mix-blend-overlay" />

      <div className="relative z-10 container mx-auto px-6 text-center">
        {/* Title */}
        <motion.h2
          className="text-4xl md:text-5xl font-bold mb-20 tracking-tight drop-shadow-[0_0_30px_rgba(255,0,0,0.35)]"
          variants={fadeUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          خدماتنا
        </motion.h2>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-24 items-center max-w-6xl mx-auto">
          {/* LEFT COLUMN */}
          <div className="flex flex-col gap-20 text-right md:text-center">
            {services.slice(0, 2).map((srv, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="flex flex-col gap-4"
              >
                <div className="flex items-center gap-4 justify-start md:justify-center">
                  <div className="text-red-500">{srv.icon}</div>
                  <h3 className="text-2xl font-bold">{srv.title}</h3>
                </div>
                <p className="text-gray-300 leading-relaxed">{srv.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* LOGO MIDDLE */}
          <motion.div
            className="flex justify-center items-center"
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <img
              src="/meta/logo-icon-white.png"
              className="w-64 drop-shadow-[0_0_35px_rgba(255,0,0,0.2)]"
            />
          </motion.div>

          {/* RIGHT COLUMN */}
          <div className="flex flex-col gap-20 text-right md:text-center">
            {services.slice(2, 4).map((srv, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="flex flex-col gap-4"
              >
                <div className="flex items-center gap-4 justify-start md:justify-center">
                  <div className="text-red-500">{srv.icon}</div>
                  <h3 className="text-2xl font-bold">{srv.title}</h3>
                </div>
                <p className="text-gray-300 leading-relaxed">{srv.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
