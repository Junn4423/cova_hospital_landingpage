"use client";

import { ShieldCheck, FileSignature, Gavel, FlaskConical, Stethoscope, Microscope } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const commitments = [
  {
    icon: ShieldCheck,
    title: "FDA Approved",
    desc: "Tất cả sản phẩm đều được FDA (Cục Quản lý Thực phẩm và Dược phẩm Hoa Kỳ) phê duyệt, đảm bảo an toàn tuyệt đối.",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: FileSignature,
    title: "ISO 13485 Certified",
    desc: "Hệ thống quản lý chất lượng đạt tiêu chuẩn ISO 13485 dành riêng cho thiết bị y tế, kiểm soát quy trình nghiêm ngặt.",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: Gavel,
    title: "Tuân thủ pháp luật",
    desc: "Mọi sản phẩm tuân thủ đầy đủ quy định của Bộ Y tế Việt Nam và các tiêu chuẩn quốc tế về thiết bị y tế.",
    color: "bg-purple-50 text-purple-600",
  },
  {
    icon: FlaskConical,
    title: "Kiểm nghiệm chặt chẽ",
    desc: "Quy trình kiểm nghiệm 3 giai đoạn: kiểm tra đầu vào, kiểm soát quá trình và kiểm định đầu ra trước khi giao hàng.",
    color: "bg-amber-50 text-amber-600",
  },
  {
    icon: Stethoscope,
    title: "Hỗ trợ kỹ thuật 24/7",
    desc: "Đội ngũ kỹ thuật viên chuyên môn cao sẵn sàng hỗ trợ lắp đặt, bảo trì và tư vấn sử dụng thiết bị.",
    color: "bg-red-50 text-red-500",
  },
  {
    icon: Microscope,
    title: "Bảo hành toàn diện",
    desc: "Chính sách bảo hành dài hạn cùng dịch vụ bảo trì định kỳ, đảm bảo thiết bị hoạt động ổn định tối đa.",
    color: "bg-teal-50 text-primary",
  },
];

export default function SpecialtiesSection() {
  return (
    <section id="quality" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-primary font-semibold text-sm tracking-wide uppercase mb-3">
            Cam kết chất lượng
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-text-dark mb-4">
            Tiêu chuẩn <span className="text-primary">quốc tế</span>
          </h2>
          <p className="text-text-muted leading-relaxed">
            Mỗi sản phẩm đều trải qua quy trình kiểm định nghiêm ngặt, đảm bảo
            đạt các chứng nhận quốc tế uy tín nhất trong ngành y tế.
          </p>
        </AnimatedSection>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {commitments.map((item, i) => (
            <AnimatedSection key={item.title} delay={i * 0.07}>
              <div className="group bg-white rounded-3xl p-6 md:p-8 border border-border-color hover:border-transparent hover:shadow-[var(--shadow-elevated)] hover:-translate-y-1 transition-all duration-300 cursor-pointer h-full">
                <div
                  className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}
                >
                  <item.icon className="w-7 h-7" />
                </div>
                <h3 className="font-bold text-text-dark text-xl mb-3 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-text-muted text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
