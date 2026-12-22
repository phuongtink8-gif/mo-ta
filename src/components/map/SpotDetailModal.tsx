import React from 'react';
import { MapSpot, TabType } from '../../types';
import { 
  X, MapPin, Phone, Globe, Clock, Compass, Navigation, 
  ExternalLink, CheckCircle2, AlertCircle, Share2, Sparkles, BookOpen
} from 'lucide-react';

interface SpotDetailModalProps {
  spot: MapSpot | null;
  userCoords: { lat: number; lng: number } | null;
  onClose: () => void;
  onNavigate: (spot: MapSpot) => void;
  setActiveTab: (tab: TabType) => void;
}

export const SpotDetailModal: React.FC<SpotDetailModalProps> = ({
  spot,
  userCoords,
  onClose,
  onNavigate,
  setActiveTab
}) => {
  if (!spot) return null;

  // Calculate distance if coordinates available
  const getDistanceText = () => {
    if (!userCoords || spot.lat === null || spot.lng === null) return null;
    const R = 6371; // Earth radius in km
    const dLat = (spot.lat - userCoords.lat) * (Math.PI / 180);
    const dLng = (spot.lng - userCoords.lng) * (Math.PI / 180);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(userCoords.lat * (Math.PI / 180)) *
      Math.cos(spot.lat * (Math.PI / 180)) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const dist = R * c;
    return dist < 1 ? `${Math.round(dist * 1000)} m` : `${dist.toFixed(1)} km`;
  };

  const distanceText = getDistanceText();

  // Official Google Maps Direction / Search URL
  const googleMapsUrl = spot.lat !== null && spot.lng !== null
    ? `https://www.google.com/maps/dir/?api=1&destination=${spot.lat},${spot.lng}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${spot.name}, ${spot.address}`)}`;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: spot.name,
        text: `${spot.name} - Điểm đến du lịch & văn hóa tại Xã Đường Hoa, Quảng Ninh`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(`${spot.name} - ${spot.address}`);
      alert('Đã sao chép thông tin địa điểm vào clipboard!');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div 
        className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-100 flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header with Image */}
        <div className="relative h-64 sm:h-72 w-full bg-slate-900 shrink-0">
          <img 
            src={spot.image} 
            alt={spot.name} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
          
          {/* Close & Action Buttons */}
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <button
              onClick={handleShare}
              className="p-2.5 rounded-full bg-black/40 hover:bg-black/60 text-white backdrop-blur-md transition-colors"
              title="Chia sẻ địa điểm"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2.5 rounded-full bg-black/40 hover:bg-black/60 text-white backdrop-blur-md transition-colors"
              title="Đóng cửa sổ"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Verification Badge & Category */}
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-600 text-white shadow-md">
              {spot.categoryLabel}
            </span>
            {spot.isVerifiedCoordinates ? (
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-950/80 text-emerald-200 border border-emerald-400/40 backdrop-blur-md flex items-center gap-1 shadow-md">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Tọa độ thực địa đã xác minh</span>
              </span>
            ) : (
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-950/80 text-amber-200 border border-amber-400/40 backdrop-blur-md flex items-center gap-1 shadow-md">
                <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
                <span>Đang cập nhật vị trí chính xác</span>
              </span>
            )}
          </div>

          {/* Bottom Title Info */}
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <h3 className="font-display font-bold text-xl sm:text-2xl drop-shadow-md text-white mb-1">
              {spot.name}
            </h3>
            <p className="text-xs sm:text-sm text-slate-200 flex items-center gap-1.5 drop-shadow">
              <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>{spot.address ? spot.address.replace(/tỉnh quảng ninh/gi, 'TP Quảng Ninh') : ''}</span>
            </p>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-slate-700 text-sm">
          
          {/* Status & Coordinates Details */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                Tọa độ & Định vị thực địa:
              </span>
              {spot.lat !== null && spot.lng !== null ? (
                <div className="font-mono text-xs font-semibold text-emerald-800 mt-0.5 flex items-center gap-2">
                  <span>Vĩ độ: {spot.lat.toFixed(5)}° N</span>
                  <span>•</span>
                  <span>Kinh độ: {spot.lng.toFixed(5)}° E</span>
                </div>
              ) : (
                <div className="text-xs text-amber-800 font-medium mt-0.5 flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                  <span>Chờ khảo sát tọa độ GPS chính thức từ UBND Xã Đường Hoa</span>
                </div>
              )}
            </div>

            {distanceText && (
              <div className="text-right shrink-0 bg-white px-3 py-1.5 rounded-xl border border-slate-200 shadow-xs">
                <span className="text-[10px] text-slate-500 block">Cách bạn khoảng</span>
                <span className="text-xs font-bold text-emerald-700">{distanceText}</span>
              </div>
            )}
          </div>

          {/* Description */}
          <div>
            <h4 className="font-bold text-slate-900 text-sm mb-2 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-emerald-600" />
              Giới Thiệu Điểm Đến
            </h4>
            <p className="text-slate-600 leading-relaxed text-xs sm:text-sm whitespace-pre-line">
              {spot.description}
            </p>
          </div>

          {/* Highlights */}
          {spot.highlights && spot.highlights.length > 0 && (
            <div>
              <h4 className="font-bold text-slate-900 text-sm mb-2 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-500" />
                Điểm Nhấn Nổi Bật
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {spot.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 bg-emerald-50/50 p-2.5 rounded-xl border border-emerald-100 text-xs text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Practical Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-2 border-t border-slate-100">
            {spot.openingHours && (
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
                <div>
                  <span className="text-slate-400 block text-[10px]">Thời gian mở cửa</span>
                  <span className="font-semibold text-slate-800">{spot.openingHours}</span>
                </div>
              </div>
            )}

            {spot.contact && (
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                <div>
                  <span className="text-slate-400 block text-[10px]">Điện thoại liên hệ</span>
                  <a href={`tel:${spot.contact}`} className="font-semibold text-emerald-700 hover:underline">
                    {spot.contact}
                  </a>
                </div>
              </div>
            )}

            {spot.website && (
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100 sm:col-span-2">
                <Globe className="w-4 h-4 text-emerald-600 shrink-0" />
                <div className="overflow-hidden">
                  <span className="text-slate-400 block text-[10px]">Cổng thông tin</span>
                  <a 
                    href={spot.website} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="font-semibold text-emerald-700 hover:underline truncate block"
                  >
                    {spot.website}
                  </a>
                </div>
              </div>
            )}

            {spot.googlePlaceId && (
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100 sm:col-span-2">
                <Compass className="w-4 h-4 text-slate-500 shrink-0" />
                <div>
                  <span className="text-slate-400 block text-[10px]">Google Place ID</span>
                  <span className="font-mono text-slate-600">{spot.googlePlaceId}</span>
                </div>
              </div>
            )}
          </div>

          {/* Tour info banner if available */}
          {spot.tourInfo && (
            <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-amber-950 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 block">
                  Trải Nghiệm Du Lịch Gắn Liền:
                </span>
                <p className="text-xs font-semibold text-amber-900 mt-0.5">
                  {spot.tourInfo}
                </p>
              </div>
              <button
                onClick={() => {
                  onClose();
                  setActiveTab('tours');
                }}
                className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shrink-0 shadow-sm transition-colors"
              >
                Đặt Tour Ngay
              </button>
            </div>
          )}

        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-slate-500">
            Dữ liệu số hóa chính thức Xã Đường Hoa
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onClose();
                onNavigate(spot);
              }}
              className="px-4 py-2.5 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-900 font-bold text-xs flex items-center gap-1.5 transition-colors"
            >
              <Navigation className="w-3.5 h-3.5 text-emerald-700" />
              <span>Chỉ Đường Trong Bản Đồ</span>
            </button>

            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs flex items-center gap-1.5 transition-colors shadow-sm"
            >
              <span>Mở Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
