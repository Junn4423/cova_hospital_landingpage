"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ArrowUp } from "lucide-react";

const quickLinks = [
  { label: "Trang chủ", href: "#hero" },
  { label: "Giải pháp", href: "#solutions" },
  { label: "Cam kết chất lượng", href: "#quality" },
  { label: "Sản phẩm", href: "#products" },
  { label: "Cơ sở vật chất", href: "#facilities" },
  { label: "Báo giá", href: "#quote" },
];

const productLinks = [
  "Vật tư tiêu hao",
  "Thiết bị phòng mổ",
  "Thiết bị phòng Lab",
  "Dụng cụ nha khoa",
  "Thiết bị chẩn đoán",
  "Hóa chất xét nghiệm",
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-text-dark text-white">
      {/* CTA Section */}
      <div className="bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                Bạn cần tư vấn thiết bị y tế?
              </h3>
              <p className="text-white/80">
                Liên hệ ngay để nhận báo giá và tư vấn miễn phí từ chuyên gia.
              </p>
            </div>
            <a
              href="tel:0559526824"
              className="flex items-center gap-2 bg-white text-primary hover:bg-white/90 px-8 py-4 rounded-2xl font-bold text-lg transition-all active:scale-95 shrink-0"
            >
              <Phone className="w-5 h-5" />
              0559 526 824
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="#hero" className="flex items-center gap-3 mb-5">
              <Image
                src="https://res.cloudinary.com/dky6wyvnm/image/upload/v1765349145/landing_page_assets/album/logocova.png"
                alt="COVASOL Logo"
                width={40}
                height={40}
                className="rounded-lg"
              />
              <span className="font-bold text-lg text-white">COVASOL</span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Đối tác tin cậy trong phân phối vật liệu y tế và thiết bị cao
              cấp cho các bệnh viện và phòng khám trên toàn quốc. Cam kết chất
              lượng, uy tín hàng đầu.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-5">Liên kết nhanh</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-primary text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-bold text-white mb-5">Sản phẩm</h4>
            <ul className="space-y-3">
              {productLinks.map((name) => (
                <li key={name}>
                  <Link
                    href="#products"
                    className="text-white/60 hover:text-primary text-sm transition-colors"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-white mb-5">Thông tin liên hệ</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <p className="text-white/60 text-sm">
                  TP. Hồ Chí Minh, Việt Nam
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a
                  href="tel:0559526824"
                  className="text-white/60 hover:text-primary text-sm transition-colors"
                >
                  0559 526 824
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a
                  href="mailto:info@covasol.com.vn"
                  className="text-white/60 hover:text-primary text-sm transition-colors"
                >
                  info@covasol.com.vn
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div className="text-white/60 text-sm">
                  <p>Thứ 2 - Thứ 7: 8:00 - 17:30</p>
                  <p>Chủ nhật: Nghỉ</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-sm text-center sm:text-left">
            &copy; {new Date().getFullYear()} COVASOL. Powered by{" "}
            <a
              href="https://covasol.com.vn"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-primary/80 font-medium transition-colors"
            >
              covasol.com.vn
            </a>
          </p>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 bg-white/10 hover:bg-primary rounded-lg flex items-center justify-center text-white transition-all"
            aria-label="Lên đầu trang"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
