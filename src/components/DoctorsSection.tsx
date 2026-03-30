"use client";

import Image from "next/image";
import AnimatedSection from "./AnimatedSection";

const products = [
  {
    name: "Máy thở ICU cao cấp",
    category: "Thiết bị phòng ICU",
    tag: "Bán chạy",
    tagColor: "bg-red-500",
    image:
      "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Monitor theo dõi bệnh nhân",
    category: "Thiết bị chẩn đoán",
    tag: "Mới",
    tagColor: "bg-primary",
    image:
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Bàn mổ đa năng",
    category: "Thiết bị phòng mổ",
    tag: "Premium",
    tagColor: "bg-accent text-text-dark",
    image:
      "https://images.unsplash.com/photo-1551190822-a9ce113ac6f6?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Máy siêu âm 4D",
    category: "Thiết bị chẩn đoán hình ảnh",
    tag: "Hot",
    tagColor: "bg-orange-500",
    image:
      "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?q=80&w=800&auto=format&fit=crop",
  },
];

export default function DoctorsSection() {
  return (
    <section id="products" className="section-padding bg-bg-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-primary font-semibold text-sm tracking-wide uppercase mb-3">
            Sản phẩm nổi bật
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-text-dark mb-4">
            Thiết bị y tế <span className="text-primary">cao cấp</span>
          </h2>
          <p className="text-text-muted leading-relaxed">
            Các dòng thiết bị y tế hàng đầu thế giới, được các bệnh viện lớn tin dùng
            với công nghệ tiên tiến và độ bền vượt trội.
          </p>
        </AnimatedSection>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <AnimatedSection key={product.name} delay={i * 0.1}>
              <div className="group bg-white rounded-3xl overflow-hidden border border-border-color hover:border-transparent hover:shadow-[var(--shadow-elevated)] hover:-translate-y-1 transition-all duration-300">
                {/* Image */}
                <div className="relative h-[260px] overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  {/* Tag */}
                  <div
                    className={`absolute top-4 right-4 ${product.tagColor} text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-[var(--shadow-sm)]`}
                  >
                    {product.tag}
                  </div>
                </div>
                {/* Info */}
                <div className="p-5">
                  <p className="text-primary font-semibold text-xs uppercase tracking-wide mb-1.5">
                    {product.category}
                  </p>
                  <h3 className="font-bold text-lg text-text-dark group-hover:text-primary transition-colors mb-3">
                    {product.name}
                  </h3>
                  <a
                    href="#quote"
                    className="inline-flex items-center text-primary font-semibold text-sm hover:gap-3 gap-1.5 transition-all"
                  >
                    Yêu cầu báo giá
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
