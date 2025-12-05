"use client";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative w-full bg-[#0d0d0d] text-white pt-20 pb-10 overflow-hidden border-t border-red-900/20">
      {/* Metallic radial glow */}
      <div
        className="absolute left-1/2 top-[10%] -translate-x-1/2 w-[900px] h-[400px] rounded-full blur-[120px] opacity-20"
        style={{
          background:
            "radial-gradient(circle at center, #550000 0%, #220000 40%, #000 100%)",
        }}
      />

      {/* Metal texture */}
      <div className="absolute inset-0 bg-[url('/images/metal-texture.jpg')] opacity-[0.12] mix-blend-overlay" />

      <div className="relative z-10 max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-14">
        {/* LOGO + ABOUT */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="space-y-5"
        >
          <img
            src="/meta/logo-white.png"
            className="w-40 opacity-90 drop-shadow-[0_0_20px_rgba(255,0,0,0.25)]"
          />

          <p className="text-gray-300 leading-relaxed text-sm mt-4">
            شركة الوزن الثمين هي شركة متخصصة في شراء وتجهيز وتصدير المعادن
            والخردة بجودة عالية وبأعلى معايير الاحترافية.
          </p>
        </motion.div>

        {/* QUICK LINKS */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.1 }}
          className="space-y-4"
        >
          <h3 className="text-xl font-bold mb-3">روابط سريعة</h3>
          <ul className="space-y-3 text-gray-300 text-sm">
            <li>
              <a href="#about" className="hover:text-red-500 transition">
                من نحن
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-red-500 transition">
                خدماتنا
              </a>
            </li>
            <li>
              <a href="#materials" className="hover:text-red-500 transition">
                المواد التي نشتريها
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-red-500 transition">
                تواصل معنا
              </a>
            </li>
          </ul>
        </motion.div>

        {/* CONTACT INFO */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="space-y-6"
        >
          <h3 className="text-xl font-bold mb-3">معلومات التواصل</h3>

          <div className="flex gap-4 items-center">
            <Phone className="w-6 h-6 text-red-500" />
            <a
              href="tel:+218912186060"
              dir="ltr"
              className="text-gray-300 hover:text-red-500 transition text-sm"
            >
              +218 91 218 6060
            </a>
          </div>

          <div className="flex gap-4 items-center">
            <Mail className="w-6 h-6 text-red-500" />
            <a
              href="mailto:info@alwaznalthamin.com.ly"
              className="text-gray-300 hover:text-red-500 transition text-sm"
            >
              info@alwaznalthamin.com.ly
            </a>
          </div>

          <div className="flex gap-4 items-start">
            <MapPin className="w-6 h-6 text-red-500" />
            <p className="text-gray-300 text-sm leading-relaxed">
              كرزاز - مصراتة | ليبيا
            </p>
          </div>
        </motion.div>
      </div>

      {/* COPYRIGHT */}
      <div className="relative z-10 text-center text-gray-500 text-sm mt-20 pt-6 border-t border-red-900/20">
        © {new Date().getFullYear()} شركة الوزن الثمين — جميع الحقوق محفوظة
      </div>
    </footer>
  );
}
