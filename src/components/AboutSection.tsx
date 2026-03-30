"use client";

import Image from "next/image";
import { Stethoscope, FlaskConical, Microscope } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const solutions = [
  {
    icon: Stethoscope,
    title: "Vật tư tiêu hao",
    desc: "Băng gạc, kim tiêm, găng tay y tế, chỉ phẫu thuật và các vật tư tiêu hao chất lượng cao đạt chuẩn quốc tế, phục vụ mọi nhu cầu lâm sàng.",
    image:
      "https://images.unsplash.com/photo-1583947215259-38e31be8751f?q=80&w=800&auto=format&fit=crop",
    color: "bg-teal-50 text-primary",
  },
  {
    icon: FlaskConical,
    title: "Thiết bị phòng Lab",
    desc: "Máy ly tâm, kính hiển vi, máy phân tích sinh hóa và hệ thống xét nghiệm tự động cho phòng thí nghiệm hiện đại.",
    image:
      "https://images.unsplash.com/photo-1582719471384-894fbb16e074?q=80&w=800&auto=format&fit=crop",
    color: "bg-amber-50 text-amber-600",
  },
  {
    icon: Microscope,
    title: "Dụng cụ nha khoa",
    desc: "Bộ dụng cụ nha khoa chuyên nghiệp, ghế nha, máy X-ray nha khoa và vật liệu phục hình răng chất lượng cao.",
    image:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?q=80&w=800&auto=format&fit=crop",
    color: "bg-blue-50 text-blue-600",
  },
];

export default function AboutSection() {
  return (
    <section id="solutions" className="section-padding bg-bg-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-primary font-semibold text-sm tracking-wide uppercase mb-3">
            Giải pháp toàn diện
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-text-dark mb-4">
            Đa dạng sản phẩm{" "}
            <span className="text-primary">vật tư y tế</span>
          </h2>
          <p className="text-text-muted leading-relaxed">
            Chúng tôi cung cấp đầy đủ các danh mục vật tư y tế và thiết bị cao
            cấp, đáp ứng mọi nhu cầu của bệnh viện và phòng khám.
          </p>
        </AnimatedSection>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {solutions.map((item, i) => (
            <AnimatedSection key={item.title} delay={i * 0.15}>
              <div className="group bg-white rounded-3xl overflow-hidden border border-border-color hover:border-transparent hover:shadow-[var(--shadow-elevated)] hover:-translate-y-2 transition-all duration-300 h-full flex flex-col">
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  {/* Icon badge */}
                  <div
                    className={`absolute top-4 left-4 w-12 h-12 ${item.color} rounded-xl flex items-center justify-center shadow-[var(--shadow-md)] backdrop-blur-sm`}
                  >
                    <item.icon className="w-6 h-6" />
                  </div>
                </div>
                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-bold text-text-dark text-xl mb-3 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-text-muted text-sm leading-relaxed flex-1">
                    {item.desc}
                  </p>
                  <a
                    href="#quote"
                    className="inline-flex items-center text-primary font-semibold text-sm mt-4 hover:gap-3 gap-1.5 transition-all"
                  >
                    Tìm hiểu thêm
                    <span className="text-lg">&rarr;</span>
                  </a>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
