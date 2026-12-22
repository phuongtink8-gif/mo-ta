import React from 'react';
import { TabType } from '../types';
import { Leaf, MapPin, Calendar, Sparkles, ChevronRight, Waves } from 'lucide-react';
import { DUONG_HOA_TEA_HERO_IMAGE } from '../assets/duongHoaHero';

interface HeroBannerProps {
  setActiveTab: (tab: TabType) => void;
  onOpenAiGuide: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ setActiveTab, onOpenAiGuide }) => {
  return (
    <section className="relative bg-[#064e3b] text-white overflow-hidden border-b border-emerald-700/40" id="hero-banner">
      
      {/* Background Image from Uploaded / Provided Photo with Natural Brightness */}
      <div className="absolute inset-0 z-0">
        <img
          src={DUONG_HOA_TEA_HERO_IMAGE}
          alt="Đồi chè Đường Hoa"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center transform scale-102 filter brightness-[0.98] contrast-[1.03] saturate-[1.06]"
        />
        
        {/* Natural Tea-Green Transparent Gradient Overlay (Crisp, High Legibility, Vibrant Tea Hills) */}
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(90deg, rgba(0, 82, 62, 0.76) 0%, rgba(0, 112, 82, 0.50) 45%, rgba(12, 125, 92, 0.26) 100%)',
          }}
        />

        {/* Subtle Tea-Sunlight Warm Radial Glow (Warm tea sunshine accent without glare) */}
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 70% 55% at 78% 22%, rgba(245, 185, 60, 0.18) 0%, rgba(53, 201, 154, 0.10) 42%, transparent 70%)',
          }}
        />

        {/* Soft bottom blend to transition smoothly into page content */}
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(to top, rgba(3, 56, 40, 0.35) 0%, transparent 25%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Main Hero Copy */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-900/60 border border-emerald-400/40 text-[#DFFFEF] text-xs sm:text-sm font-semibold backdrop-blur-md shadow-xs">
              <Leaf className="w-4 h-4 text-[#35C99A] animate-pulse" />
              <span>Thủ phủ Chè miền Đông và Di sản văn hóa</span>
            </div>

            {/* Headline */}
            <h1 
              className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.12]"
              style={{
                color: '#F8FFF8',
                textShadow: '0 2px 10px rgba(0, 50, 40, 0.32)',
              }}
            >
              Xã Đường Hoa
              <span 
                className="block mt-2 sm:mt-3 italic text-xl sm:text-2xl md:text-3xl lg:text-[30px] xl:text-[36px] 2xl:text-[40px] leading-snug font-medium sm:whitespace-nowrap"
                style={{
                  color: '#DFFFEF',
                  textShadow: '0 2px 8px rgba(0, 50, 40, 0.25)',
                }}
              >
                Văn hóa bản địa hòa quyện cùng hương trà
              </span>
            </h1>

            {/* Paragraph */}
            <p 
              className="text-base sm:text-[17px] max-w-[680px] font-normal leading-[1.75] sm:leading-[1.8]"
              style={{
                color: '#E8FFF7',
                textShadow: '0 1px 4px rgba(0, 35, 25, 0.35)',
              }}
            >
              Chào mừng bạn đến với đất và người xã Đường Hoa, tỉnh Quảng Ninh. Vùng đất giàu bản sắc văn hóa, nơi những giá trị truyền thống được gìn giữ qua nhiều thế hệ. Từ những lễ hội cộng đồng, những ngôi đình cổ, những phong tục giàu bản sắc đến những đồi chè xanh mướt, tất cả tạo nên một Đường Hoa vừa gần gũi, bình dị vừa giàu tiềm năng phát triển du lịch trải nghiệm.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <button
                onClick={() => setActiveTab('map')}
                className="flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#16B98A] to-[#35C99A] hover:from-[#19d19c] hover:to-[#3fe2ae] text-[#023828] font-extrabold text-sm sm:text-base shadow-lg shadow-emerald-950/40 hover:shadow-emerald-500/30 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <MapPin className="w-5 h-5 text-[#023828]" />
                <span>Khám Phá Bản Đồ Số</span>
                <ChevronRight className="w-4 h-4 text-[#023828]" />
              </button>

              <button
                onClick={() => setActiveTab('tours')}
                className="flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-emerald-950/45 hover:bg-emerald-900/60 text-[#F8FFF8] font-bold text-sm sm:text-base border border-emerald-400/50 hover:border-emerald-300 backdrop-blur-md transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 shadow-md cursor-pointer"
              >
                <Sparkles className="w-5 h-5 text-[#FDE68A]" />
                <span>Đặt Tour Hái Chè Trải Nghiệm</span>
              </button>
            </div>

            {/* Quick Feature Pills */}
            <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-emerald-500/30 text-xs sm:text-sm">
              <div 
                onClick={() => setActiveTab('festivals')}
                className="p-3.5 rounded-2xl bg-emerald-950/35 border border-emerald-400/25 hover:border-emerald-300/50 hover:bg-emerald-800/40 backdrop-blur-md transition-all cursor-pointer shadow-xs"
              >
                <div className="flex items-center gap-2 text-[#FDE68A] font-bold mb-1">
                  <Calendar className="w-4 h-4 text-[#FDE68A]" />
                  <span>Lễ Hội Khỏi Kêm</span>
                </div>
                <p className="text-[11px] text-[#DFFFEF]/85 leading-relaxed">
                  Nghi lễ mở cửa rừng và gìn giữ, lan tỏa những giá trị truyền thống
                </p>
              </div>

              <div 
                onClick={() => setActiveTab('tea')}
                className="p-3.5 rounded-2xl bg-emerald-950/35 border border-emerald-400/25 hover:border-emerald-300/50 hover:bg-emerald-800/40 backdrop-blur-md transition-all cursor-pointer shadow-xs"
              >
                <div className="flex items-center gap-2 text-[#35C99A] font-bold mb-1">
                  <Leaf className="w-4 h-4 text-[#35C99A]" />
                  <span>Lễ Hội Trà</span>
                </div>
                <p className="text-[11px] text-[#DFFFEF]/85 leading-relaxed">
                  Hành trình 65 năm hình thành và phát triển vùng chè
                </p>
              </div>

              <div 
                onClick={() => setActiveTab('festivals')}
                className="p-3.5 rounded-2xl bg-emerald-950/35 border border-emerald-400/25 hover:border-emerald-300/50 hover:bg-emerald-800/40 backdrop-blur-md transition-all cursor-pointer shadow-xs"
              >
                <div className="flex items-center gap-2 text-[#6EE7B7] font-bold mb-1">
                  <Waves className="w-4 h-4 text-[#6EE7B7]" />
                  <span>Lễ Hội Đình Tó</span>
                </div>
                <p className="text-[11px] text-[#DFFFEF]/85 leading-relaxed">
                  Lễ rước nước, dâng hương, tiễn tàu ra sông
                </p>
              </div>
            </div>

          </div>

          {/* Right Highlight Card - Compact Glassmorphism Cultural AI Assistant */}
          <div className="lg:col-span-4 flex justify-end">
            <div 
              className="w-full max-w-sm lg:max-w-[360px] xl:max-w-[380px] relative rounded-3xl p-5 sm:p-5.5 shadow-2xl backdrop-blur-xl space-y-4 transition-all"
              style={{
                background: 'linear-gradient(145deg, rgba(8, 127, 98, 0.45) 0%, rgba(6, 78, 59, 0.55) 50%, rgba(2, 48, 37, 0.68) 100%)',
                borderColor: 'rgba(53, 201, 154, 0.45)',
                borderWidth: '1px',
                borderStyle: 'solid',
                boxShadow: '0 20px 50px rgba(0, 35, 25, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.18)',
              }}
            >
              
              <div className="flex items-center justify-between pb-3 border-b border-emerald-400/25">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-amber-400/20 text-[#FDE68A] flex items-center justify-center border border-amber-300/35 shadow-xs shrink-0">
                    <Sparkles className="w-4.5 h-4.5 text-[#FDE68A]" />
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-sm sm:text-[15px] text-[#F8FFF8] uppercase tracking-wide">
                      TRỢ LÝ AI VĂN HÓA ĐƯỜNG HOA
                    </h3>
                    <p className="text-[11px] text-[#DFFFEF]/90 font-medium">Trợ lý số chính thức về văn hóa, vùng chè &amp; du lịch</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-400/20 border border-emerald-400/35 text-[10px] text-[#35C99A] font-bold shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#35C99A] animate-pulse"></span>
                  <span>Chính Thức</span>
                </div>
              </div>

              <p 
                className="text-xs leading-relaxed italic"
                style={{ color: '#E8FFF7' }}
              >
                “Đường Hoa là không gian văn hóa – thiên nhiên gắn với vùng chè và đời sống cộng đồng. Khi khám phá Đường Hoa, bạn có thể tìm hiểu văn hóa bản địa, các lễ hội, vùng chè Đường Hoa, sản phẩm trà và các hoạt động trải nghiệm cộng đồng.”
              </p>

              {/* Sample Quick Questions */}
              <div className="space-y-1.5 pt-0.5">
                <p className="text-[10px] uppercase tracking-wider font-bold text-[#35C99A]">Câu hỏi gợi ý:</p>
                <button
                  onClick={onOpenAiGuide}
                  className="w-full text-left p-2 rounded-xl bg-emerald-950/45 hover:bg-emerald-800/60 border border-emerald-400/25 text-xs text-[#E8FFF7] hover:text-white transition-all flex items-center justify-between group shadow-2xs cursor-pointer"
                >
                  <span className="group-hover:translate-x-0.5 transition-transform truncate pr-1">🌿 Đường Hoa có gì?</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#35C99A] shrink-0" />
                </button>
                <button
                  onClick={onOpenAiGuide}
                  className="w-full text-left p-2 rounded-xl bg-emerald-950/45 hover:bg-emerald-800/60 border border-emerald-400/25 text-xs text-[#E8FFF7] hover:text-white transition-all flex items-center justify-between group shadow-2xs cursor-pointer"
                >
                  <span className="group-hover:translate-x-0.5 transition-transform truncate pr-1">🍃 65 năm lịch sử vùng chè Đường Hoa</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#35C99A] shrink-0" />
                </button>
                <button
                  onClick={onOpenAiGuide}
                  className="w-full text-left p-2 rounded-xl bg-emerald-950/45 hover:bg-emerald-800/60 border border-emerald-400/25 text-xs text-[#E8FFF7] hover:text-white transition-all flex items-center justify-between group shadow-2xs cursor-pointer"
                >
                  <span className="group-hover:translate-x-0.5 transition-transform truncate pr-1">⛩️ Lễ hội Khỏi Kêm &amp; Lễ hội Trà Đường Hoa</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#35C99A] shrink-0" />
                </button>
              </div>

              <button
                onClick={onOpenAiGuide}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#F5A000] to-[#E09000] hover:from-[#FFB014] hover:to-[#E59800] text-[#3D2500] font-extrabold text-xs sm:text-sm shadow-lg shadow-amber-950/30 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#3D2500]" />
                <span>Hỏi Trợ Lý AI Văn Hóa Đường Hoa</span>
              </button>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

