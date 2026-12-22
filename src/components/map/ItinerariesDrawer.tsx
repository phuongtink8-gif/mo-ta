import React, { useState } from 'react';
import { TravelItinerary, MapSpot } from '../../types';
import { DUONG_HOA_ITINERARIES } from '../../data/duongHoaData';
import { 
  X, Route, Clock, Bike, Compass, MapPin, ExternalLink, 
  ChevronRight, ArrowRight, Sparkles, Check
} from 'lucide-react';

interface ItinerariesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  spots: MapSpot[];
  onSelectItinerary: (itinerary: TravelItinerary) => void;
  onFocusSpot: (spotId: string) => void;
}

export const ItinerariesDrawer: React.FC<ItinerariesDrawerProps> = ({
  isOpen,
  onClose,
  spots,
  onSelectItinerary,
  onFocusSpot
}) => {
  const [selectedItineraryId, setSelectedItineraryId] = useState<string>(DUONG_HOA_ITINERARIES[0].id);

  if (!isOpen) return null;

  const currentItinerary = DUONG_HOA_ITINERARIES.find((i) => i.id === selectedItineraryId) || DUONG_HOA_ITINERARIES[0];

  // Build Google Maps Multi-stop URL
  const generateGoogleMapsRouteUrl = (itinerary: TravelItinerary) => {
    const spotCoords = itinerary.stops
      .map((stop) => {
        const spot = spots.find((s) => s.id === stop.spotId);
        if (spot && spot.lat !== null && spot.lng !== null) {
          return `${spot.lat},${spot.lng}`;
        }
        return encodeURIComponent(`${stop.spotName}, Xã Đường Hoa, Quảng Ninh`);
      })
      .filter(Boolean);

    if (spotCoords.length < 2) return 'https://www.google.com/maps';

    const origin = spotCoords[0];
    const destination = spotCoords[spotCoords.length - 1];
    const waypoints = spotCoords.slice(1, spotCoords.length - 1).join('|');

    let url = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}`;
    if (waypoints) {
      url += `&waypoints=${waypoints}`;
    }
    return url;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div 
        className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-slate-100 flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-6 bg-emerald-950 text-white flex items-center justify-between border-b border-emerald-900 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-emerald-800 text-emerald-300 border border-emerald-700">
              <Route className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                Gợi Ý Hành Trình Khám Phá Đường Hoa
              </h3>
              <p className="text-xs text-emerald-200/80">
                Lộ trình du lịch trải nghiệm văn hóa, danh trà và cảnh quan thiên nhiên bản địa
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-emerald-900 text-emerald-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="p-3 bg-slate-50 border-b border-slate-200 flex flex-wrap gap-2 shrink-0">
          {DUONG_HOA_ITINERARIES.map((itinerary) => {
            const isSelected = itinerary.id === currentItinerary.id;
            return (
              <button
                key={itinerary.id}
                onClick={() => setSelectedItineraryId(itinerary.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-emerald-800 text-white shadow-md'
                    : 'bg-white text-slate-700 hover:bg-emerald-50 border border-slate-200'
                }`}
              >
                <span>{itinerary.title}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${isSelected ? 'bg-emerald-900 text-emerald-200' : 'bg-slate-100 text-slate-500'}`}>
                  {itinerary.duration}
                </span>
              </button>
            );
          })}
        </div>

        {/* Itinerary Details Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          
          {/* Top Summary Card */}
          <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 sm:p-5 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider block">
                  {currentItinerary.subtitle}
                </span>
                <h4 className="font-display font-bold text-xl text-emerald-950 mt-0.5">
                  {currentItinerary.title}
                </h4>
              </div>

              <div className="flex items-center gap-3 text-xs shrink-0 font-medium">
                <span className="flex items-center gap-1 bg-white px-2.5 py-1 rounded-lg border border-emerald-200 text-emerald-900">
                  <Clock className="w-3.5 h-3.5 text-emerald-600" />
                  {currentItinerary.duration}
                </span>
                <span className="flex items-center gap-1 bg-white px-2.5 py-1 rounded-lg border border-emerald-200 text-emerald-900">
                  <Bike className="w-3.5 h-3.5 text-emerald-600" />
                  {currentItinerary.transportation}
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {currentItinerary.description}
            </p>

            <div className="text-[11px] text-emerald-900/80 pt-1 border-t border-emerald-200/60 flex items-center gap-2">
              <Compass className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
              <span>Phù hợp cho: <strong>{currentItinerary.suitableFor}</strong></span>
            </div>
          </div>

          {/* Sequential Stops Timeline */}
          <div>
            <h5 className="font-bold text-slate-900 text-sm mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              Sơ Đồ Lộ Trình Từng Chặng ({currentItinerary.stops.length} Điểm Dừng Chân)
            </h5>

            <div className="relative pl-6 sm:pl-8 border-l-2 border-emerald-300 space-y-6 ml-3">
              {currentItinerary.stops.map((stop, idx) => {
                const spot = spots.find((s) => s.id === stop.spotId);
                return (
                  <div key={idx} className="relative group">
                    {/* Circle Node */}
                    <div className="absolute -left-[31px] sm:-left-[39px] top-0.5 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-emerald-800 text-white font-bold text-xs flex items-center justify-center shadow-md border-2 border-white">
                      {idx + 1}
                    </div>

                    {/* Stop Card */}
                    <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs hover:border-emerald-400 hover:shadow-md transition-all">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2">
                          <h6 className="font-bold text-sm text-slate-900">
                            {stop.spotName}
                          </h6>
                          {spot && (
                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                              {spot.categoryLabel}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100 flex items-center gap-1">
                            <Clock className="w-3 h-3 text-emerald-600" />
                            {stop.estimatedTime}
                          </span>

                          <button
                            onClick={() => {
                              onFocusSpot(stop.spotId);
                              onClose();
                            }}
                            className="text-[11px] font-bold text-emerald-700 hover:text-emerald-900 underline flex items-center gap-0.5"
                          >
                            <span>Xem trên bản đồ</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      <p className="text-xs text-slate-600 leading-relaxed">
                        {stop.activity}
                      </p>

                      {stop.tip && (
                        <div className="mt-2.5 p-2 rounded-xl bg-amber-50/70 border border-amber-200/60 text-[11px] text-amber-950 flex items-start gap-1.5">
                          <span className="font-bold text-amber-800 shrink-0">💡 Lưu ý:</span>
                          <span>{stop.tip}</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-slate-500">
            Hành trình gợi ý chuẩn hóa theo địa bàn Xã Đường Hoa
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onSelectItinerary(currentItinerary);
                onClose();
              }}
              className="px-4 py-2.5 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-900 font-bold text-xs flex items-center gap-1.5 transition-colors"
            >
              <Route className="w-3.5 h-3.5 text-emerald-700" />
              <span>Kích Hoạt Tuyến Trên Bản Đồ</span>
            </button>

            <a
              href={generateGoogleMapsRouteUrl(currentItinerary)}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs flex items-center gap-1.5 transition-colors shadow-sm"
            >
              <span>Mở Chỉ Đường Google Maps Toàn Tuyến</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
