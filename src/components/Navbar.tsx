import React, { useState } from 'react';
import { TabType } from '../types';
import { Compass, Leaf, Sparkles, MapPin, Calendar, Camera, ShoppingBag, Menu, X, PhoneCall } from 'lucide-react';
import { LogoWeb } from './LogoWeb';

interface NavbarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenAiGuide: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  cartCount,
  onOpenCart,
  onOpenAiGuide,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Trang Chủ', icon: <Compass className="w-4 h-4" /> },
    { id: 'tea', label: 'Đồi Chè & Đặc Sản', icon: <Leaf className="w-4 h-4" /> },
    { id: 'festivals', label: 'Lễ Hội Di Sản', icon: <Calendar className="w-4 h-4" /> },
    { id: 'map', label: 'Bản Đồ Số', icon: <MapPin className="w-4 h-4" /> },
    { id: 'tours', label: 'Đặt Tour', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'gallery', label: 'Ảnh & Đánh Giá', icon: <Camera className="w-4 h-4" /> },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#074736]/95 backdrop-blur-md border-b border-emerald-600/35 text-[#F8FFF8] shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-17">
          
          {/* Logo / Title */}
          <div 
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="relative rounded-full shadow-md shadow-emerald-950/40 group-hover:scale-105 transition-transform duration-200">
              <LogoWeb className="w-9 h-9 sm:w-10 sm:h-10 drop-shadow" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display font-bold text-base sm:text-lg tracking-tight text-[#F8FFF8] group-hover:text-[#35C99A] transition-colors">
                  ĐƯỜNG HOA
                </span>
                <span className="text-[9px] uppercase tracking-wider font-semibold px-1.5 py-0.2 rounded-full bg-emerald-800/80 text-[#DFFFEF] border border-emerald-500/30">
                  Quảng Ninh
                </span>
              </div>
              <p className="text-[11px] text-[#DFFFEF]/90 font-medium tracking-wide hidden sm:block">
                VÙNG CHÈ ĐÔNG BẮC
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#16B98A] text-[#023828] shadow-sm'
                      : 'text-[#E8FFF7]/90 hover:bg-[#0b5c46] hover:text-white'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            
            {/* AI Guide Launcher */}
            <button
              onClick={onOpenAiGuide}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#F5A000] to-[#E09000] hover:from-[#FFB014] hover:to-[#E59800] text-[#3D2500] font-bold text-xs shadow-sm hover:brightness-105 active:scale-95 transition-all cursor-pointer"
              title="Mở Trợ lý AI trả lời tự động du lịch Đường Hoa"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#3D2500] animate-pulse" />
              <span className="hidden sm:inline">Trợ Lý AI</span>
            </button>

            {/* Shopping Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2 rounded-xl bg-[#0b5c46]/80 text-[#DFFFEF] hover:text-white hover:bg-[#0f6f54] transition-all cursor-pointer border border-emerald-500/25"
              title="Giỏ hàng trà đặc sản"
            >
              <ShoppingBag className="w-4.5 h-4.5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4.5 h-4.5 rounded-full bg-[#F5A000] text-[#3D2500] font-extrabold text-[10px] flex items-center justify-center shadow-md">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-[#0b5c46]/80 text-[#DFFFEF] lg:hidden hover:text-white border border-emerald-500/25"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#074736] border-b border-emerald-600/40 px-4 pt-2 pb-6 space-y-1.5 shadow-2xl">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#16B98A] text-[#023828] shadow-sm'
                    : 'text-[#E8FFF7] hover:bg-[#0b5c46]'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}

          <div className="pt-3 border-t border-emerald-600/35 flex items-center justify-between text-xs text-[#DFFFEF] px-2">
            <div className="flex items-center gap-2">
              <PhoneCall className="w-4 h-4 text-[#35C99A]" />
              <span>Hotline UBND Xã Đường Hoa: 0203.388.1234</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
