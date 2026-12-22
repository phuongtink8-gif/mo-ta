import React from 'react';
import { TabType } from '../types';
import { Leaf, MapPin, Phone, Mail, Calendar, Compass, ShieldCheck, Heart } from 'lucide-react';
import { LogoWeb } from './LogoWeb';

interface FooterProps {
  setActiveTab: (tab: TabType) => void;
  onOpenAiGuide: () => void;
  onOpenGoogleSheets?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab, onOpenAiGuide, onOpenGoogleSheets }) => {
  return (
    <footer className="bg-emerald-950 text-emerald-100 border-t border-emerald-800/60 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Column 1: Brand & Mission */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative rounded-full shadow-md shadow-emerald-950/80">
                <LogoWeb className="w-11 h-11 drop-shadow-md" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-emerald-100">
                  XÃ ĐƯỜNG HOA - TP QUẢNG NINH
                </h3>
                <p className="text-xs text-emerald-400 font-medium">Hương chè truyền thống &amp; Văn hóa bản địa</p>
              </div>
            </div>

            <p className="text-xs text-emerald-200/80 leading-relaxed max-w-sm">
              Cổng thông tin du lịch và quảng bá văn hóa chính thức xã Đường Hoa, TP Quảng Ninh. Nơi bảo tồn những đồi chè xanh ngát và các lễ hội truyền thống mang bản sắc văn hóa riêng.
            </p>

            <div className="pt-2 text-xs text-emerald-300 space-y-1">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Trụ sở UBND xã Đường Hoa, TP Quảng Ninh.</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Hotline Du Lịch: 0203.388.1234 - 0982.123.456</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Email: dulich.duonghoa@quangninh.gov.vn</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-sm text-amber-300 uppercase tracking-wider">Khám Phá Di Sản</h4>
            <ul className="space-y-2 text-emerald-200/80">
              <li>
                <button onClick={() => setActiveTab('tea')} className="hover:text-amber-200 transition-colors">
                  🍃 Đồi chè Đường Hoa
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('festivals')} className="hover:text-amber-200 transition-colors">
                  ⛩️ Lễ Hội Khỏi Kêm (Dao Thanh Phán - Thanh Y)
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('festivals')} className="hover:text-amber-200 transition-colors">
                  🍵 Lễ hội Trà Đường Hoa
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('festivals')} className="hover:text-amber-200 transition-colors">
                  ⚓ Lễ hội Đình Tó (Ngư dân biển)
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('map')} className="hover:text-amber-200 transition-colors">
                  🗺️ Bản đồ số du lịch thông minh
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Tours & Services */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-sm text-amber-300 uppercase tracking-wider">Dịch Vụ & Tour</h4>
            <ul className="space-y-2 text-emerald-200/80">
              <li>
                <button onClick={() => setActiveTab('tours')} className="hover:text-amber-200 transition-colors">
                  ✨ Tour 1 Ngày Làm Nghệ Nhân Sao Chè
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('tours')} className="hover:text-amber-200 transition-colors">
                  ✨ Tour Văn Hóa Khỏi Kêm & Đồi Chè
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('tours')} className="hover:text-amber-200 transition-colors">
                  ✨ Tour Biển Đình Tó & Tiệc Hải Sản
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('tea')} className="hover:text-amber-200 transition-colors">
                  🛒 Đặt mua Chè Đường Hoa OCOP 4 sao
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('gallery')} className="hover:text-amber-200 transition-colors">
                  📸 Chia sẻ ảnh & đánh giá trải nghiệm
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Digital Support */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-sm text-amber-300 uppercase tracking-wider">Hỗ Trợ Chuyển Đổi Số</h4>
            <p className="text-emerald-200/80 leading-relaxed">
              Ứng dụng nền tảng số hóa quảng bá xã Đường Hoa kết hợp Trợ Lý AI hỗ trợ tư vấn du khách 24/7.
            </p>

            <button
              onClick={onOpenAiGuide}
              className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-amber-950 font-bold transition-colors shadow-md text-xs flex items-center justify-center gap-1.5"
            >
              <span>Trợ Lý AI Du Lịch Đường Hoa</span>
            </button>

            {onOpenGoogleSheets && (
              <button
                onClick={onOpenGoogleSheets}
                className="w-full py-2 rounded-xl bg-emerald-900/80 hover:bg-emerald-800 text-emerald-200 hover:text-white font-semibold transition-colors border border-emerald-700/60 text-xs flex items-center justify-center gap-1.5"
              >
                <span>📊 Cài Đặt Google Sheets (Apps Script)</span>
              </button>
            )}
          </div>

        </div>

        {/* Bottom Banner & Copyright */}
        <div className="pt-8 border-t border-emerald-900 flex flex-col sm:flex-row items-center justify-between text-xs text-emerald-400/80 gap-4">
          <p>© 2026 UBND Xã Đường Hoa, TP Quảng Ninh. Tất cả quyền được bảo lưu.</p>
          <div className="flex items-center gap-1 text-emerald-300">
            <span>Bảo tồn & phát triển di sản chè, văn hóa bản địa Quảng Ninh</span>
            <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
          </div>
        </div>

      </div>
    </footer>
  );
};
