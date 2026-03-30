"use client";

import { useState } from "react";
import { Send, Phone, Mail, MapPin } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

export default function QuoteSection() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="quote" className="section-padding bg-bg-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left - Info */}
          <AnimatedSection direction="left">
            <span className="inline-block text-primary font-semibold text-sm tracking-wide uppercase mb-3">
              Liên hệ báo giá
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-text-dark mb-6 leading-tight">
              Đăng ký nhận{" "}
              <span className="text-primary">báo giá nhanh</span>
            </h2>
            <p className="text-text-muted leading-relaxed mb-8">
              Gửi yêu cầu ngay để nhận báo giá chi tiết các sản phẩm vật tư y
              tế và thiết bị phòng mổ cao cấp. Đội ngũ tư vấn sẽ liên hệ bạn
              trong vòng 24 giờ.
            </p>

            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary-light rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-text-muted">Hotline</p>
                  <a
                    href="tel:0559526824"
                    className="font-bold text-text-dark hover:text-primary transition-colors"
                  >
                    0559 526 824
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary-light rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-text-muted">Email</p>
                  <a
                    href="mailto:info@covasol.com.vn"
                    className="font-bold text-text-dark hover:text-primary transition-colors"
                  >
                    info@covasol.com.vn
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary-light rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-text-muted">Địa chỉ</p>
                  <p className="font-bold text-text-dark">
                    TP. Hồ Chí Minh, Việt Nam
                  </p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Right - Form */}
          <AnimatedSection direction="right">
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-[var(--shadow-lg)] border border-border-color">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-primary-light rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-text-dark mb-2">
                    Gửi yêu cầu thành công!
                  </h3>
                  <p className="text-text-muted">
                    Chúng tôi sẽ liên hệ bạn trong vòng 24 giờ.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="space-y-5"
                >
                  <h3 className="text-xl font-bold text-text-dark mb-1">
                    Đăng ký nhận báo giá
                  </h3>
                  <p className="text-text-muted text-sm mb-4">
                    Điền thông tin bên dưới, chúng tôi sẽ phản hồi sớm nhất.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text-dark mb-1.5">
                        Họ và tên
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Nguyễn Văn A"
                        className="w-full px-4 py-3 rounded-xl border border-border-color focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-dark mb-1.5">
                        Số điện thoại
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="0912 345 678"
                        className="w-full px-4 py-3 rounded-xl border border-border-color focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-dark mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="email@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-border-color focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-dark mb-1.5">
                      Tên bệnh viện / phòng khám
                    </label>
                    <input
                      type="text"
                      placeholder="Bệnh viện ABC"
                      className="w-full px-4 py-3 rounded-xl border border-border-color focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-dark mb-1.5">
                      Sản phẩm quan tâm
                    </label>
                    <select className="w-full px-4 py-3 rounded-xl border border-border-color focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm text-text-muted">
                      <option value="">Chọn danh mục sản phẩm</option>
                      <option value="consumables">Vật tư tiêu hao</option>
                      <option value="equipment">Thiết bị phòng mổ</option>
                      <option value="lab">Thiết bị phòng Lab</option>
                      <option value="dental">Dụng cụ nha khoa</option>
                      <option value="diagnostic">Thiết bị chẩn đoán</option>
                      <option value="other">Khác</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-dark mb-1.5">
                      Ghi chú
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Mô tả nhu cầu của bạn..."
                      className="w-full px-4 py-3 rounded-xl border border-border-color focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-text-dark px-6 py-4 rounded-2xl font-bold text-lg transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,215,0,0.4)] active:scale-[0.98]"
                  >
                    <Send className="w-5 h-5" />
                    Gửi yêu cầu
                  </button>
                </form>
              )}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
