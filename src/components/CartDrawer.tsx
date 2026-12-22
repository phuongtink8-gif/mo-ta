import React, { useState } from 'react';
import { TeaProduct } from '../types';
import { ShoppingBag, Trash2, CheckCircle2, Phone, MapPin, User, X } from 'lucide-react';

interface CartItem {
  product: TeaProduct;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState<any | null>(null);

  if (!isOpen) return null;

  const totalAmount = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          phone,
          address,
          note,
          items: cartItems.map((i) => ({
            productId: i.product.id,
            productName: i.product.name,
            quantity: i.quantity,
            price: i.product.price,
          })),
          totalPrice: totalAmount,
        }),
      });

      const data = await res.json();
      if (data.success && data.order) {
        setOrderSuccess(data.order);
        onClearCart();
      } else {
        alert('Có lỗi khi tạo đơn hàng. Rất mong quý khách thử lại!');
      }
    } catch (error) {
      alert('Không thể kết nối máy chủ. Vui lòng thử lại!');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex justify-end">
      <div className="bg-white max-w-md w-full h-full flex flex-col justify-between p-6 shadow-2xl relative overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200">
          <div className="flex items-center gap-2 text-emerald-950 font-bold text-lg">
            <ShoppingBag className="w-5 h-5 text-emerald-700" />
            <span>Giỏ Hàng Đặc Sản Chè</span>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-100 text-slate-500">
            <X className="w-5 h-5" />
          </button>
        </div>

        {!orderSuccess ? (
          <>
            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto py-4 space-y-4">
              {cartItems.length === 0 ? (
                <div className="text-center py-12 space-y-3 text-slate-400">
                  <ShoppingBag className="w-12 h-12 mx-auto text-slate-300" />
                  <p className="text-xs">Giỏ hàng của bạn chưa có sản phẩm chè Đường Hoa nào.</p>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div key={item.product.id} className="flex gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
                    <img src={item.product.image} alt={item.product.name} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                    <div className="flex-1 space-y-1">
                      <h4 className="font-bold text-slate-900">{item.product.name}</h4>
                      <p className="text-emerald-800 font-semibold">{item.product.price.toLocaleString('vi-VN')} đ</p>
                      
                      <div className="flex items-center justify-between pt-1">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, -1)}
                            className="w-6 h-6 rounded bg-slate-200 font-bold text-slate-700"
                          >
                            -
                          </button>
                          <span className="font-bold text-slate-900">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, 1)}
                            className="w-6 h-6 rounded bg-slate-200 font-bold text-slate-700"
                          >
                            +
                          </button>
                        </div>

                        <button
                          onClick={() => onRemoveItem(item.product.id)}
                          className="text-rose-500 hover:text-rose-700 p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}

              {/* Checkout Form */}
              {cartItems.length > 0 && (
                <form onSubmit={handleCheckoutSubmit} className="pt-4 border-t border-slate-200 space-y-3 text-xs">
                  <h4 className="font-bold text-emerald-950 uppercase text-[11px] tracking-wider">Thông Tin Giao Hàng & Đặt Hàng</h4>
                  
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Họ & Tên *</label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Ví dụ: Trần Văn Nam"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Số Điện Thoại Nhận Hàng *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0912.xxx.xxx"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Địa Chỉ Nhận Hàng *</label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Số nhà, đường, tỉnh/thành..."
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Ghi chú đơn hàng</label>
                    <input
                      type="text"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Ví dụ: Giao giờ hành chính, đóng gói quà tặng..."
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 outline-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 rounded-xl bg-emerald-800 text-white font-bold hover:bg-emerald-700 transition-colors shadow-md text-xs"
                    >
                      {isSubmitting ? 'Đang gửi đơn hàng...' : `Đặt Mua Trực Tiếp (${totalAmount.toLocaleString('vi-VN')} đ)`}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </>
        ) : (
          /* Order Confirmation View */
          <div className="py-12 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="font-display font-bold text-xl text-emerald-950">
              Đặt Hàng Thành Công!
            </h3>
            <p className="text-xs text-slate-600">
              Mã đơn hàng: <strong className="text-emerald-800">{orderSuccess.orderCode}</strong>
            </p>
            <p className="text-xs text-slate-500">
              HTX Chè Đường Hoa Quảng Ninh sẽ liên hệ xác nhận và giao hàng tận nơi cho bạn.
            </p>

            <button
              onClick={() => {
                setOrderSuccess(null);
                onClose();
              }}
              className="px-6 py-2.5 rounded-xl bg-emerald-950 text-white font-bold text-xs"
            >
              Tiếp Tục Khám Phá
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
