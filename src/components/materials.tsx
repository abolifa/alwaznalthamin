"use client";
import { motion } from "framer-motion";
import {
  GiMetalBar,
  GiCarBattery,
  GiGearHammer,
  GiSteelClaws,
} from "react-icons/gi";
import { RiCopperCoinLine } from "react-icons/ri";

const items = [
  { title: "الحديد", icon: <GiMetalBar size={38} /> },
  { title: "النحاس", icon: <RiCopperCoinLine size={38} /> },
  { title: "الألمنيوم", icon: <GiMetalBar size={38} /> },
  { title: "الستانلس ستيل", icon: <GiSteelClaws size={38} /> },
  { title: "البطاريات", icon: <GiCarBattery size={38} /> },
  { title: "المحركات والمعادن الثقيلة", icon: <GiGearHammer size={38} /> },
];

export default function Materials() {
  return (
    <section
      id="materials"
      className="relative w-full py-36 bg-[#121212] text-white overflow-hidden"
    >
      {/* Metallic oval background */}
      <div
        className="absolute left-1/2 top-[45%] -translate-x-1/2 -translate-y-1/2 w-[900px] h-[450px] rounded-full blur-3xl opacity-40"
        style={{
          background:
            "radial-gradient(circle at center, #555 0%, #2a2a2a 40%, #000 100%)",
        }}
      />

      {/* Texture */}
      <div className="absolute inset-0 bg-[url('/images/metal-texture.jpg')] opacity-[0.25] mix-blend-overlay" />

      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.h2
          className="text-4xl md:text-5xl font-bold mb-20 tracking-tight drop-shadow-[0_0_30px_rgba(255,0,0,0.35)]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          المواد التي نقوم بشرائها
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-14 max-w-5xl mx-auto">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* VERTICAL STEEL PLATE */}
              <div
                className="
                  w-full h-52 
                  flex flex-col items-center justify-center gap-4 
                  border border-red-900/30 
                  rounded-lg
                  shadow-[0_0_40px_rgba(255,0,0,0.10)]
                  bg-linear-to-b from-[#1b1b1b] via-[#0e0e0e] to-[#1a1a1a]
                  backdrop-blur-sm
                "
              >
                <div className="text-red-500">{item.icon}</div>
                <h3 className="text-xl font-bold">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
