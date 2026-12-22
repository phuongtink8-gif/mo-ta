import React, { useState } from 'react';
import { TeaProduct, TabType } from '../types';
import { TEA_PRODUCTS } from '../data/duongHoaData';
import {
  Leaf,
  ShoppingBag,
  Flame,
  Droplets,
  Check,
  Info,
  Sparkles,
  Filter,
  ChevronRight,
  X,
  Award
} from 'lucide-react';
import artisanTeaRoastingImage from '../assets/images/artisan_tea_roasting_1787216129109.jpg';

interface TeaCultureSectionProps {
  onAddToCart: (product: TeaProduct) => void;
  setActiveTab: (tab: TabType) => void;
}

export const TeaCultureSection: React.FC<TeaCultureSectionProps> = ({ onAddToCart, setActiveTab }) => {
  const [selectedProduct, setSelectedProduct] = useState<TeaProduct | null>(null);
  const [filterGrade, setFilterGrade] = useState<string>('all');
  const [addedNotice, setAddedNotice] = useState<string | null>(null);

  const filteredProducts = TEA_PRODUCTS.filter((p) => {
    if (filterGrade === 'all') return true;
    if (filterGrade === 'ocop') return p.grade.includes('OCOP');
    if (filterGrade === 'special') return p.grade.includes('Cao Cấp') || p.grade.includes('Xuất Khẩu');
    return true;
  });

  const handleAddToCartClick = (product: TeaProduct, e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setAddedNotice(product.name);
    setTimeout(() => setAddedNotice(null), 2500);
  };

  return (
    <section className="py-16 bg-gradient-to-b from-emerald-950/5 via-white to-emerald-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-semibold text-xs uppercase tracking-wider">
            <Leaf className="w-3.5 h-3.5 text-emerald-600" />
            <span>Đặc Sản Tinh Hoa Đường Hoa</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-emerald-950">
            Đồi Chè Xanh Mướt Tít Tắp & Sản Phẩm Chè Chất Lượng Cao
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Nhờ chất đất đồi đỏ vàng đặc trưng, nguồn nước suối mát trong lành và khí hậu vùng chè đặc trưng, chè Đường Hoa có hương vị thanh khiết, ngọt hậu đậm đà không thể lẫn với bất kỳ vùng trà nào khác.
          </p>
        </div>

        {/* 4-Step Artisan Tea Crafting Showcase */}
        <div className="bg-[#064e3b] text-white rounded-3xl p-6 sm:p-10 shadow-2xl overflow-hidden relative border border-emerald-500/40">
          {/* Background Photo of Traditional Tea Roasting Festival with Natural Brightness */}
          <div className="absolute inset-0 z-0">
            <img
              src={artisanTeaRoastingImage}
              alt="Sao chè truyền thống Đường Hoa"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center filter brightness-[0.94] contrast-[1.04] saturate-[1.06] scale-102"
            />
            {/* Natural transparent gradient overlay as requested */}
            <div 
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'linear-gradient(90deg, rgba(0, 82, 62, 0.78) 0%, rgba(0, 112, 82, 0.58) 45%, rgba(12, 125, 92, 0.38) 100%)',
              }}
            />
            {/* Subtle warm tea sunshine glow */}
            <div 
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse 70% 55% at 78% 22%, rgba(245, 185, 60, 0.16) 0%, rgba(53, 201, 154, 0.10) 45%, transparent 70%)',
              }}
            />
          </div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl -z-0 pointer-events-none"></div>
          
          <div className="relative z-10 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-emerald-400/30">
              <div>
                <span className="text-[#FDE68A] font-bold text-xs tracking-widest uppercase">Bí Quyết Bốn Thập Kỷ</span>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-emerald-50 mt-1">
                  Quy Trình Chế Biến Trà Thủ Công Chảo Gang
                </h3>
              </div>
              <button
                onClick={() => setActiveTab('tours')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#F5A000] to-[#E09000] hover:from-[#FFB014] hover:to-[#E59800] text-[#3D2500] font-extrabold text-xs sm:text-sm transition-all shadow-md cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#3D2500]" />
                <span>Đặt Tour Thử Sao Chè Ngay</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              {/* Step 1 */}
              <div className="bg-emerald-950/45 backdrop-blur-md border border-emerald-400/25 rounded-2xl p-5 space-y-3 relative group hover:border-emerald-300/60 transition-all shadow-xs">
                <div className="w-9 h-9 rounded-xl bg-emerald-400/20 text-[#35C99A] font-bold text-sm flex items-center justify-center border border-emerald-400/30">
                  01
                </div>
                <h4 className="font-bold text-base text-[#F8FFF8] flex items-center gap-2">
                  <Leaf className="w-4 h-4 text-[#35C99A]" />
                  <span>Hái Búp Sương Sớm</span>
                </h4>
                <p className="text-xs text-[#DFFFEF]/90 leading-relaxed">
                  Búp chè non được nghệ nhân hái bằng tay khi những giọt sương mai chưa kịp tan trên lá, đảm bảo nguyên vị ngọt tươi nguyên bản.
                </p>
              </div>

              {/* Step 2 */}
              <div className="bg-emerald-950/45 backdrop-blur-md border border-emerald-400/25 rounded-2xl p-5 space-y-3 relative group hover:border-emerald-300/60 transition-all shadow-xs">
                <div className="w-9 h-9 rounded-xl bg-emerald-400/20 text-[#35C99A] font-bold text-sm flex items-center justify-center border border-emerald-400/30">
                  02
                </div>
                <h4 className="font-bold text-base text-[#F8FFF8] flex items-center gap-2">
                  <Droplets className="w-4 h-4 text-teal-300" />
                  <span>Làm Héo Tự Nhiên</span>
                </h4>
                <p className="text-xs text-[#DFFFEF]/90 leading-relaxed">
                  Rải mỏng chè trên nia gặt bằng tre, làm héo vừa đủ dưới bóng râm gió nhẹ đồi chè để lá dẻo dai và giữ trọn dưỡng chất.
                </p>
              </div>

              {/* Step 3 */}
              <div className="bg-emerald-950/45 backdrop-blur-md border border-emerald-400/25 rounded-2xl p-5 space-y-3 relative group hover:border-emerald-300/60 transition-all shadow-xs">
                <div className="w-9 h-9 rounded-xl bg-amber-400/20 text-[#FDE68A] font-bold text-sm flex items-center justify-center border border-amber-300/30">
                  03
                </div>
                <h4 className="font-bold text-base text-[#F8FFF8] flex items-center gap-2">
                  <Flame className="w-4 h-4 text-[#FDE68A]" />
                  <span>Sao Gang & Diệt Men</span>
                </h4>
                <p className="text-xs text-[#DFFFEF]/90 leading-relaxed">
                  Nghệ nhân dùng tay trần đảo chè liên tục trên chảo gang đun củi ở nhiệt độ chuẩn xác để giữ sắc xanh tự nhiên và loại bỏ đắng gắt.
                </p>
              </div>

              {/* Step 4 */}
              <div className="bg-emerald-950/45 backdrop-blur-md border border-emerald-400/25 rounded-2xl p-5 space-y-3 relative group hover:border-emerald-300/60 transition-all shadow-xs">
                <div className="w-9 h-9 rounded-xl bg-amber-400/20 text-[#FDE68A] font-bold text-sm flex items-center justify-center border border-amber-300/30">
                  04
                </div>
                <h4 className="font-bold text-base text-[#F8FFF8] flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#FDE68A]" />
                  <span>Vò Xoăn & Thưởng Trà</span>
                </h4>
                <p className="text-xs text-[#DFFFEF]/90 leading-relaxed">
                  Vò xoăn cẩn thận để tạo cánh chè tôm cong thanh thoát, sấy khô đóng gói chân không bảo lưu hương thơm lúa non quý giá.
                </p>
              </div>

            </div>
          </div>
        </div>

        {/* Added to cart notification popover */}
        {addedNotice && (
          <div className="fixed bottom-6 right-6 z-50 bg-emerald-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-emerald-500/50 flex items-center gap-3 animate-bounce">
            <div className="w-7 h-7 rounded-full bg-emerald-500 text-emerald-950 flex items-center justify-center font-bold">
              ✓
            </div>
            <div className="text-xs sm:text-sm">
              Đã thêm <strong className="text-amber-300">{addedNotice}</strong> vào giỏ hàng!
            </div>
          </div>
        )}

        {/* Products Showcase Catalog */}
        <div className="space-y-8">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-emerald-100">
            <div>
              <h3 className="font-display font-bold text-2xl text-emerald-950">
                Danh Mục Danh Trà Đường Hoa
              </h3>
              <p className="text-xs sm:text-sm text-slate-500">
                Lựa chọn sản phẩm chè chất lượng cao chính gốc Đường Hoa, Quảng Ninh
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-2 bg-emerald-950/5 p-1 rounded-xl">
              <button
                onClick={() => setFilterGrade('all')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  filterGrade === 'all'
                    ? 'bg-emerald-800 text-white shadow-sm'
                    : 'text-slate-600 hover:text-emerald-900'
                }`}
              >
                Tất Cả
              </button>
              <button
                onClick={() => setFilterGrade('ocop')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  filterGrade === 'ocop'
                    ? 'bg-emerald-800 text-white shadow-sm'
                    : 'text-slate-600 hover:text-emerald-900'
                }`}
              >
                Trà OCOP
              </button>
              <button
                onClick={() => setFilterGrade('special')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  filterGrade === 'special'
                    ? 'bg-emerald-800 text-white shadow-sm'
                    : 'text-slate-600 hover:text-emerald-900'
                }`}
              >
                Dòng Cao Cấp
              </button>
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => setSelectedProduct(product)}
                className="bg-white rounded-3xl border border-emerald-900/10 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between cursor-pointer group"
              >
                <div>
                  <div className="relative h-56 overflow-hidden bg-slate-100">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-emerald-950/80 backdrop-blur-sm text-emerald-300 text-[11px] font-semibold px-3 py-1 rounded-full border border-emerald-700/50 flex items-center gap-1">
                      <Award className="w-3 h-3 text-amber-400" />
                      <span>{product.grade}</span>
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <h4 className="font-display font-bold text-lg text-emerald-950 group-hover:text-emerald-700 transition-colors">
                      {product.name}
                    </h4>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>

                    {/* Taste Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {product.tasteProfile.map((tag, idx) => (
                        <span key={idx} className="text-[10px] bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded-md font-medium border border-emerald-200/50">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400 block">Đơn giá</span>
                    <span className="font-bold text-lg text-emerald-800">
                      {product.priceDisplay || `${product.price.toLocaleString('vi-VN')} đ`}
                    </span>
                    <span className="text-xs text-slate-500 ml-1">/ {product.unit}</span>
                  </div>

                  <button
                    onClick={(e) => handleAddToCartClick(product, e)}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors shadow-sm"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Thêm</span>
                  </button>
                </div>

              </div>
            ))}
          </div>

        </div>

      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 relative shadow-2xl border border-emerald-900/10">
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="h-64 rounded-2xl overflow-hidden bg-slate-100">
                <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
              </div>

              <div className="space-y-4">
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 inline-block">
                  {selectedProduct.grade}
                </span>
                <h3 className="font-display font-bold text-2xl text-emerald-950">
                  {selectedProduct.name}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {selectedProduct.description}
                </p>
                <div>
                  <span className="font-bold text-2xl text-emerald-800">
                    {selectedProduct.priceDisplay || `${selectedProduct.price.toLocaleString('vi-VN')} đ`}
                  </span>
                  <span className="text-xs text-slate-500 ml-1.5">/ {selectedProduct.unit}</span>
                </div>

                <button
                  onClick={(e) => {
                    handleAddToCartClick(selectedProduct, e);
                    setSelectedProduct(null);
                  }}
                  className="w-full py-3 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Thêm Vào Giỏ Hàng Mua Trực Tiếp</span>
                </button>
              </div>
            </div>

            {/* Brewing Guide */}
            <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-200/60 space-y-3">
              <h4 className="font-semibold text-sm text-emerald-950 flex items-center gap-2">
                <Info className="w-4 h-4 text-emerald-700" />
                <span>Hướng Dẫn Pha Trà Ngon Chuẩn Vị Đường Hoa</span>
              </h4>
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="bg-white p-2.5 rounded-xl border border-emerald-100">
                  <span className="text-slate-400 block text-[10px]">Nhiệt độ nước</span>
                  <strong className="text-emerald-900 font-bold">{selectedProduct.brewingGuide.temp}</strong>
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-emerald-100">
                  <span className="text-slate-400 block text-[10px]">Thời gian hãm</span>
                  <strong className="text-emerald-900 font-bold">{selectedProduct.brewingGuide.time}</strong>
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-emerald-100">
                  <span className="text-slate-400 block text-[10px]">Tỷ lệ trà</span>
                  <strong className="text-emerald-900 font-bold">{selectedProduct.brewingGuide.ratio}</strong>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
