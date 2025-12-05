"use client";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setSent(false);
    setError("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    // Target company email
    formData.append("to", "info@alwaznalthamin.com.ly");

    try {
      const response = await fetch("https://relay.eratech.com.ly/send", {
        method: "POST",
        body: formData,
      });

      const text = await response.text();

      if (text.includes("OK")) {
        setSent(true);
        form.reset();
      } else {
        setError("⚠ حدث خطأ أثناء الإرسال");
      }
    } catch {
      setError("⚠ فشل الاتصال بالخادم");
    }

    setLoading(false);
  };

  return (
    <section
      id="contact"
      className="relative w-full py-32 bg-[#111] text-white overflow-hidden"
    >
      {/* Metallic glow */}
      <div
        className="absolute left-1/2 top-[40%] -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] rounded-full blur-[120px] opacity-30"
        style={{
          background:
            "radial-gradient(circle at center, #444 0%, #222 40%, #000 100%)",
        }}
      />

      {/* Metal texture */}
      <div className="absolute inset-0 bg-[url('/images/metal-texture.jpg')] opacity-[0.2] mix-blend-overlay" />

      <div className="relative z-10 max-w-7xl mx-auto px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center text-4xl md:text-5xl font-black mb-20 drop-shadow-[0_0_25px_rgba(255,0,0,0.4)]"
        >
          تواصل معنا
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
          {/* CONTACT INFO CARD */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="
              bg-[#181818] border border-red-900/30 rounded-3xl p-10 shadow-[0_0_40px_rgba(255,0,0,0.15)]
              backdrop-blur-md space-y-10
            "
          >
            <div className="flex gap-5 items-start">
              <Phone className="w-7 h-7 text-red-500 shrink-0" />
              <div>
                <h4 className="text-xl font-bold mb-2 text-white">الهاتف</h4>
                <a
                  href="tel:+218912186060"
                  dir="ltr"
                  className="text-gray-300 hover:text-red-500 transition underline"
                >
                  +218 91 218 6060
                </a>
              </div>
            </div>

            <div className="flex gap-5 items-start">
              <Mail className="w-7 h-7 text-red-500 shrink-0" />
              <div>
                <h4 className="text-xl font-bold mb-2 text-white">
                  البريد الإلكتروني
                </h4>
                <a
                  href="mailto:info@alwaznalthamin.com.ly"
                  className="text-gray-300 hover:text-red-500 transition underline"
                >
                  info@alwaznalthamin.com.ly
                </a>
              </div>
            </div>

            <div className="flex gap-5 items-start">
              <MapPin className="w-7 h-7 text-red-500 shrink-0" />
              <div>
                <h4 className="text-xl font-bold mb-2 text-white">العنوان</h4>
                <p className="text-gray-300">كرزاز - مصراتة | ليبيا</p>
              </div>
            </div>

            {/* MAP */}
            <div className="rounded-2xl overflow-hidden h-[280px] border border-red-900/40 shadow-[0_0_25px_rgba(255,0,0,0.25)]">
              <iframe
                src="https://maps.google.com/maps?q=32.34065861238693,15.094341084654713&z=15&output=embed"
                className="w-full h-full"
                loading="lazy"
              ></iframe>
            </div>
          </motion.div>

          {/* FORM */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="
              bg-[#181818] border border-red-900/30 rounded-3xl p-10 shadow-[0_0_40px_rgba(255,0,0,0.15)]
              flex flex-col gap-6 backdrop-blur-md
            "
          >
            <input
              name="name"
              placeholder="الاسم بالكامل"
              required
              className="p-4 rounded-xl bg-[#101010] text-white border border-red-900/40 focus:ring-2 focus:ring-red-500 outline-none"
            />

            <input
              name="email"
              type="email"
              required
              placeholder="البريد الإلكتروني"
              className="p-4 rounded-xl bg-[#101010] text-white border border-red-900/40 focus:ring-2 focus:ring-red-500 outline-none"
            />

            <input
              name="phone"
              placeholder="رقم الهاتف"
              className="p-4 rounded-xl bg-[#101010] text-white border border-red-900/40 focus:ring-2 focus:ring-red-500 outline-none"
            />

            <input
              name="subject"
              placeholder="الموضوع"
              className="p-4 rounded-xl bg-[#101010] text-white border border-red-900/40 focus:ring-2 focus:ring-red-500 outline-none"
            />

            <textarea
              name="message"
              rows={6}
              required
              placeholder="اكتب رسالتك..."
              className="p-4 rounded-xl bg-[#101010] text-white border border-red-900/40 focus:ring-2 focus:ring-red-500 outline-none"
            />

            {sent && (
              <p className="text-green-500 text-sm text-center">
                ✓ تم إرسال الرسالة بنجاح
              </p>
            )}
            {error && (
              <p className="text-red-500 text-sm text-center">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="
                py-4 rounded-xl bg-red-600 hover:bg-red-700 transition 
                text-white font-bold text-lg disabled:opacity-50
                shadow-[0_0_25px_rgba(255,0,0,0.35)]
              "
            >
              {loading ? "جارٍ الإرسال..." : "إرسال الرسالة"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
