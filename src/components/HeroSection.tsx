"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, FileText } from "lucide-react";

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2000&auto=format&fit=crop"
          alt="Bác sĩ trong phòng mổ hiện đại"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#064e4e]/95 via-[#0A7E7E]/80 to-[#0A7E7E]/40 backdrop-blur-[1px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 right-[15%] w-64 h-64 bg-white/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 left-[10%] w-96 h-96 bg-[#FFD700]/10 rounded-full blur-3xl"
        />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-0">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              Đối tác tin cậy của các bệnh viện hàng đầu
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6 drop-shadow-lg"
          >
            Cung cấp giải pháp{" "}
            <span className="text-accent drop-shadow-[0_0_15px_rgba(255,215,0,0.4)]">
              vật tư y tế
            </span>
            <br />
            hàng đầu
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg sm:text-xl text-white/90 max-w-xl mb-10 leading-relaxed drop-shadow"
          >
            Cung cấp thiết bị phòng mổ, vật tư tiêu hao, dụng cụ chẩn đoán
            và hóa chất xét nghiệm cao cấp cho các bệnh viện và phòng khám trên toàn quốc.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#quote"
              className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-text-dark px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,215,0,0.5)] active:scale-95"
            >
              <FileText className="w-5 h-5" />
              Nhận báo giá
            </a>
            <a
              href="#solutions"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 border border-white/20 hover:border-white/40"
            >
              Tìm hiểu thêm
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-16 pt-8 border-t border-white/20"
          >
            {[
              { number: "500+", label: "Sản phẩm y tế" },
              { number: "200+", label: "Bệnh viện đối tác" },
              { number: "10+", label: "Năm kinh nghiệm" },
              { number: "FDA", label: "Chứng nhận quốc tế" },
            ].map((stat) => (
              <div key={stat.label} className="relative group">
                <div className="absolute -inset-2 bg-white/5 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative">
                  <div className="text-3xl sm:text-4xl font-bold text-white mb-1 drop-shadow-md">
                    {stat.number}
                  </div>
                  <div className="text-sm font-medium text-white/80">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <ArrowDown className="w-6 h-6 text-white/50" />
      </motion.div>
    </section>
  );
}
