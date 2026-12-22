import React, { useState } from 'react';
import { ExperienceTour, TourBooking } from '../types';
import { EXPERIENCE_TOURS } from '../data/duongHoaData';
import { Sparkles, Clock, Users, CheckCircle2, Calendar, Phone, Mail, User, ShieldCheck, QrCode, X, ChevronRight } from 'lucide-react';

export const TourBookingSection: React.FC = () => {
  const [selectedTour, setSelectedTour] = useState<ExperienceTour | null>(null);
  const [bookingModalOpen, setBookingModalOpen] = useState<boolean>(false);
  const [bookingSuccess, setBookingSuccess] = useState<TourBooking | null>(null);

  // Form states
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState(2);
  const [addons, setAddons] = useState<string[]>([]);
  const [specialRequests, setSpecialRequests] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const availableAddons = [
    { id: 'costume', name: 'Cho thuê trang phục dân tộc Sán Chỉ / Dao', price: 80000 },
    { id: 'bbq', name: 'Nâng cấp Tiệc BBQ Mâm cỗ đồi chè ban đêm', price: 150000 },
    { id: 'boat', name: 'Thuyền tham quan cửa biển bến Đình Tó', price: 100000 },
  ];

  const toggleAddon = (id: string) => {
    if (addons.includes(id)) {
      setAddons(addons.filter((a) => a !== id));
    } else {
      setAddons([...addons, id]);
    }
  };

  const calculateTotal = () => {
    if (!selectedTour) return 0;
    const basePrice = selectedTour.price * guests;
    const addonPrice = addons.reduce((sum, addonId) => {
      const item = availableAddons.find((a) => a.id === addonId);
      return sum + (item ? item.price * guests : 0);
    }, 0);
    return basePrice + addonPrice;
  };

  const handleOpenBooking = (tour: ExperienceTour) => {
    setSelectedTour(tour);
    setBookingModalOpen(true);
    setBookingSuccess(null);
  };

  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTour) return;

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/tours/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tourId: selectedTour.id,
          tourTitle: selectedTour.title,
          customerName,
          phone,
          email,
          date,
          guests,
          addons,
          totalPrice: calculateTotal(),
          specialRequests,
        }),
      });

      const data = await res.json();
      if (data.success && data.booking) {
        setBookingSuccess(data.booking);
      } else {
        alert('Có lỗi xảy ra khi đặt tour. Rất mong quý khách thử lại!');
      }
    } catch (error) {
      console.error('Booking error:', error);
      alert('Không thể kết nối máy chủ. Quý khách vui lòng kiểm tra kết nối.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-16 bg-gradient-to-b from-white via-emerald-950/5 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 font-semibold text-xs uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-700" />
            <span>Trải Nghiệm Thực Tế Đồi Chè & Lễ Hội</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-emerald-950">
            Hệ Thống Đặt Tour Trải Nghiệm Chế Biến Trà Thủ Công
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Hòa mình vào đời sống nông dân đồi chè Đường Hoa: Tự tay hái búp chè tươi hừng đông, thử sức đảo chè trên chảo gang nóng và hòa mình vào lễ hội văn hóa độc đáo.
          </p>
        </div>

        {/* Tour List Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {EXPERIENCE_TOURS.map((tour) => (
            <div
              key={tour.id}
              className="bg-white rounded-3xl border border-emerald-900/10 overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-60 overflow-hidden bg-slate-100">
                  <img
                    src={tour.image}
                    alt={tour.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-emerald-950/80 backdrop-blur-sm text-amber-300 text-xs font-semibold px-3 py-1 rounded-full border border-emerald-700/50 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{tour.duration}</span>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <h3 className="font-display font-bold text-xl text-emerald-950 group-hover:text-emerald-700 transition-colors">
                    {tour.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {tour.description}
                  </p>

                  <div className="space-y-1.5 pt-2">
                    <span className="text-[11px] font-bold text-emerald-950 uppercase tracking-wider block">Điểm nổi bật:</span>
                    {tour.highlights.map((h, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 pt-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-slate-400 block">Giá tour / khách</span>
                  <span className="font-bold text-xl text-emerald-900">
                    {tour.price.toLocaleString('vi-VN')} đ
                  </span>
                </div>

                <button
                  onClick={() => handleOpenBooking(tour)}
                  className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-amber-950 font-bold text-xs shadow-md transition-all flex items-center gap-1.5"
                >
                  <Sparkles className="w-4 h-4 text-amber-950" />
                  <span>Đặt Tour Trải Nghiệm</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Tour Booking Modal */}
      {bookingModalOpen && selectedTour && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 relative shadow-2xl border border-emerald-900/10">
            <button
              onClick={() => {
                setBookingModalOpen(false);
                setBookingSuccess(null);
              }}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {!bookingSuccess ? (
              <form onSubmit={handleSubmitBooking} className="space-y-6">
                
                <div>
                  <span className="text-xs font-semibold text-amber-600 uppercase tracking-wider">Phiếu Đặt Tour Trải Nghiệm</span>
                  <h3 className="font-display font-bold text-2xl text-emerald-950">
                    {selectedTour.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">Thời lượng: {selectedTour.duration}</p>
                </div>

                {/* Customer Details Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Họ & Tên Trưởng Đoàn *</label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Ví dụ: Nguyễn Văn An"
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Số Điện Thoại Liên Hệ *</label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="0982.xxx.xxx"
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Email Nhận Vé xác nhận</label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nguyenvanan@gmail.com"
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Ngày Trải Nghiệm *</label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="date"
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Guest counter & Addons */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between text-xs bg-slate-50 p-3 rounded-xl border">
                    <span className="font-semibold text-slate-700">Số lượng du khách tham gia:</span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setGuests(Math.max(1, guests - 1))}
                        className="w-7 h-7 rounded-lg bg-slate-200 font-bold text-slate-700 hover:bg-slate-300"
                      >
                        -
                      </button>
                      <span className="font-bold text-emerald-900 text-sm">{guests} khách</span>
                      <button
                        type="button"
                        onClick={() => setGuests(guests + 1)}
                        className="w-7 h-7 rounded-lg bg-slate-200 font-bold text-slate-700 hover:bg-slate-300"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Add-on toggles */}
                  <div className="space-y-2">
                    <span className="font-semibold text-xs text-slate-700 block">Dịch vụ bổ sung trải nghiệm (Tùy chọn):</span>
                    {availableAddons.map((item) => {
                      const isChecked = addons.includes(item.id);
                      return (
                        <div
                          key={item.id}
                          onClick={() => toggleAddon(item.id)}
                          className={`p-3 rounded-xl border text-xs cursor-pointer flex items-center justify-between transition-colors ${
                            isChecked ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-medium' : 'bg-white border-slate-200 text-slate-600'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <input type="checkbox" checked={isChecked} readOnly className="rounded text-emerald-600" />
                            <span>{item.name}</span>
                          </div>
                          <span className="font-bold text-emerald-800">+{item.price.toLocaleString('vi-VN')} đ / khách</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Total Price & Confirmation Button */}
                <div className="p-4 bg-emerald-950 text-white rounded-2xl flex items-center justify-between">
                  <div>
                    <span className="text-[11px] text-emerald-300 block">Tổng chi phí dự kiến</span>
                    <strong className="text-xl sm:text-2xl text-amber-300 font-bold">
                      {calculateTotal().toLocaleString('vi-VN')} đ
                    </strong>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-amber-950 font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2"
                  >
                    {isSubmitting ? (
                      <span>Đang xử lý...</span>
                    ) : (
                      <>
                        <ShieldCheck className="w-4 h-4 text-amber-950" />
                        <span>Xác Nhận Đặt Tour</span>
                      </>
                    )}
                  </button>
                </div>

              </form>
            ) : (
              /* Success Confirmation Ticket */
              <div className="text-center space-y-6 py-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div className="space-y-1">
                  <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Xác Nhận Đặt Tour Thành Công!</span>
                  <h3 className="font-display font-bold text-2xl text-emerald-950">
                    Mã Tour: {bookingSuccess.bookingCode}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Cảm ơn {bookingSuccess.customerName}! Ban quản lý du lịch Đường Hoa đã ghi nhận thông tin đặt tour của bạn.
                  </p>
                </div>

                <div className="bg-emerald-50 p-5 rounded-2xl border border-emerald-200 text-left space-y-2 text-xs">
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-slate-500">Tour trải nghiệm:</span>
                    <strong className="text-emerald-950">{bookingSuccess.tourTitle}</strong>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-slate-500">Ngày trải nghiệm:</span>
                    <strong className="text-emerald-950">{bookingSuccess.date}</strong>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-slate-500">Số lượng khách:</span>
                    <strong className="text-emerald-950">{bookingSuccess.guests} người</strong>
                  </div>
                  <div className="flex justify-between pt-1">
                    <span className="text-slate-500">Tổng thanh toán tại chỗ:</span>
                    <strong className="text-amber-700 text-sm font-bold">{bookingSuccess.totalPrice.toLocaleString('vi-VN')} đ</strong>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-2 p-3 bg-slate-100 rounded-xl text-slate-600 text-xs">
                  <QrCode className="w-5 h-5 text-emerald-700" />
                  <span>Quý khách chỉ cần xuất trình mã <strong>{bookingSuccess.bookingCode}</strong> khi đến điểm hẹn. Hotline hỗ trợ: 0982.123.456</span>
                </div>

                <button
                  onClick={() => {
                    setBookingModalOpen(false);
                    setBookingSuccess(null);
                  }}
                  className="w-full py-3 rounded-xl bg-emerald-950 text-white font-bold text-xs sm:text-sm hover:bg-emerald-800 transition-colors"
                >
                  Hoàn Tất & Đóng
                </button>
              </div>
            )}

          </div>
        </div>
      )}

    </section>
  );
};
