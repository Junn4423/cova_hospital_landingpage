"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import AnimatedSection from "./AnimatedSection";

const facilities = [
  {
    title: "Phòng mổ chuẩn quốc tế",
    desc: "Hệ thống phòng mổ vô trùng trang bị đầy đủ thiết bị do COVASOL cung cấp",
    image:
      "https://images.unsplash.com/photo-1581579186913-45ac3e6efe20?q=80&w=1200&auto=format&fit=crop",
    span: "md:col-span-2 md:row-span-2",
    height: "h-72 md:h-full",
  },
  {
    title: "Kho thiết bị y tế",
    desc: "Hệ thống kho vận hiện đại, bảo quản sản phẩm đạt chuẩn",
    image:
      "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?q=80&w=800&auto=format&fit=crop",
    span: "",
    height: "h-56",
  },
  {
    title: "Phòng xét nghiệm",
    desc: "Trang bị hệ thống xét nghiệm tự động cao cấp",
    image:
      "https://images.unsplash.com/photo-1582719471384-894fbb16e074?q=80&w=800&auto=format&fit=crop",
    span: "",
    height: "h-56",
  },
  {
    title: "Thiết bị chẩn đoán hình ảnh",
    desc: "Hệ thống CT, MRI thế hệ mới nhất",
    image:
      "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=800&auto=format&fit=crop",
    span: "md:col-span-2",
    height: "h-56",
  },
];

function ParallaxImage({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <div ref={ref} className={`overflow-hidden relative ${className || ""}`}>
      <motion.div style={{ y }} className="relative w-full h-[120%] -top-[10%]">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 66vw"
          className="object-cover"
        />
      </motion.div>
    </div>
  );
}

export default function FacilitiesSection() {
  return (
    <section id="facilities" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-primary font-semibold text-sm tracking-wide uppercase mb-3">
            Cơ sở vật chất
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-text-dark mb-4">
            Trang thiết bị <span className="text-primary">hiện đại</span>
          </h2>
          <p className="text-text-muted leading-relaxed">
            Hình ảnh thực tế về các thiết bị y tế cao cấp đã được COVASOL triển
            khai tại các bệnh viện đối tác trên toàn quốc.
          </p>
        </AnimatedSection>

        {/* Asymmetric Gallery Grid */}
        <div className="grid md:grid-cols-3 gap-5 auto-rows-auto">
          {facilities.map((item, i) => (
            <AnimatedSection key={item.title} delay={i * 0.1} className={item.span}>
              <div
                className={`group relative rounded-3xl overflow-hidden cursor-pointer ${item.height} shadow-[var(--shadow-md)] hover:shadow-[var(--shadow-elevated)] transition-shadow duration-300`}
              >
                <ParallaxImage
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-white font-bold text-xl mb-2">
                    {item.title}
                  </h3>
                  <p className="text-white/80 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    {item.desc}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
