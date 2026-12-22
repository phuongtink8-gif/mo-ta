import React, { useState } from 'react';
import { MapSpot, SpotCategory } from '../../types';
import { 
  X, Plus, Edit2, Trash2, Save, RotateCcw, Download, CheckCircle2, 
  AlertCircle, ShieldCheck, MapPin, Search
} from 'lucide-react';

interface AdminSpotModalProps {
  isOpen: boolean;
  onClose: () => void;
  spots: MapSpot[];
  onSaveSpots: (updatedSpots: MapSpot[]) => void;
  onResetDefaults: () => void;
}

const CATEGORY_OPTIONS: { value: SpotCategory; label: string }[] = [
  { value: 'culture', label: 'Văn Hóa (Di tích & Tâm linh)' },
  { value: 'festival', label: 'Lễ Hội (Khỏi Kêm, Lễ hội Trà, Đình Tó)' },
  { value: 'tea_area', label: 'Vùng Chè (Đồi chè mâm xôi, nương chè)' },
  { value: 'sightseeing', label: 'Điểm Tham Quan (Hồ Trúc Bài Sơn, cảnh quan)' },
  { value: 'experience', label: 'Trải Nghiệm (Hái chè, sao chè chảo gang)' },
  { value: 'cuisine', label: 'Ẩm Thực & Homestay' },
  { value: 'tea_shop', label: 'Mua Trà (Sản phẩm OCOP)' },
  { value: 'admin', label: 'Hành Chính (UBND Xã)' },
];

export const AdminSpotModal: React.FC<AdminSpotModalProps> = ({
  isOpen,
  onClose,
  spots,
  onSaveSpots,
  onResetDefaults,
}) => {
  const [selectedSpotId, setSelectedSpotId] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterVerified, setFilterVerified] = useState<'all' | 'verified' | 'pending'>('all');

  // Form State
  const [formData, setFormData] = useState<Partial<MapSpot>>({
    name: '',
    address: '',
    lat: null,
    lng: null,
    googlePlaceId: '',
    category: 'culture',
    categoryLabel: 'Văn Hóa',
    image: '',
    description: '',
    openingHours: '',
    contact: '',
    website: '',
    tourInfo: '',
    isVerifiedCoordinates: false,
    rating: 4.8,
  });

  if (!isOpen) return null;

  const filteredSpots = spots.filter((s) => {
    const matchSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        s.address.toLowerCase().includes(searchQuery.toLowerCase());
    if (filterVerified === 'verified') return matchSearch && s.isVerifiedCoordinates;
    if (filterVerified === 'pending') return matchSearch && !s.isVerifiedCoordinates;
    return matchSearch;
  });

  const handleStartCreate = () => {
    setSelectedSpotId(null);
    setFormData({
      id: `spot-custom-${Date.now()}`,
      name: '',
      address: 'Xã Đường Hoa, Tỉnh Quảng Ninh',
      lat: null,
      lng: null,
      googlePlaceId: '',
      category: 'culture',
      categoryLabel: 'Văn Hóa',
      image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80',
      description: '',
      openingHours: '07:30 - 17:30',
      contact: '',
      website: '',
      tourInfo: '',
      isVerifiedCoordinates: false,
      rating: 5.0,
      highlights: ['Điểm tham quan mới được cập nhật'],
    });
    setIsEditing(true);
  };

  const handleStartEdit = (spot: MapSpot) => {
    setSelectedSpotId(spot.id);
    setFormData({ ...spot });
    setIsEditing(true);
  };

  const handleDeleteSpot = (id: string) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa địa điểm này khỏi bản đồ số?')) {
      const updated = spots.filter((s) => s.id !== id);
      onSaveSpots(updated);
      if (selectedSpotId === id) {
        setIsEditing(false);
        setSelectedSpotId(null);
      }
    }
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name?.trim()) {
      alert('Vui lòng nhập tên địa điểm!');
      return;
    }

    const catOption = CATEGORY_OPTIONS.find((c) => c.value === formData.category);
    const categoryLabel = catOption ? catOption.label.split(' (')[0] : 'Văn Hóa';

    const cleanSpot: MapSpot = {
      id: formData.id || `spot-${Date.now()}`,
      name: formData.name.trim(),
      address: formData.address?.trim() || 'Xã Đường Hoa, Tỉnh Quảng Ninh',
      category: (formData.category as SpotCategory) || 'culture',
      categoryLabel: categoryLabel,
      lat: formData.lat !== null && formData.lat !== undefined && !isNaN(Number(formData.lat)) ? Number(formData.lat) : null,
      lng: formData.lng !== null && formData.lng !== undefined && !isNaN(Number(formData.lng)) ? Number(formData.lng) : null,
      googlePlaceId: formData.googlePlaceId?.trim() || undefined,
      image: formData.image?.trim() || 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80',
      description: formData.description?.trim() || 'Thông tin địa điểm đang được cập nhật.',
      openingHours: formData.openingHours?.trim() || undefined,
      contact: formData.contact?.trim() || undefined,
      website: formData.website?.trim() || undefined,
      tourInfo: formData.tourInfo?.trim() || undefined,
      hasTour: !!formData.tourInfo?.trim(),
      isVerifiedCoordinates: !!formData.isVerifiedCoordinates,
      rating: formData.rating || 4.8,
      highlights: formData.highlights || ['Điểm đến tiêu biểu xã Đường Hoa'],
    };

    // If coordinates are null, force isVerifiedCoordinates to false
    if (cleanSpot.lat === null || cleanSpot.lng === null) {
      cleanSpot.isVerifiedCoordinates = false;
    }

    let updated: MapSpot[];
    if (selectedSpotId) {
      updated = spots.map((s) => (s.id === selectedSpotId ? cleanSpot : s));
    } else {
      updated = [cleanSpot, ...spots];
    }

    onSaveSpots(updated);
    setIsEditing(false);
    setSelectedSpotId(null);
  };

  const handleExportJson = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(spots, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `duong_hoa_tourism_spots_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div 
        className="bg-white rounded-3xl max-w-5xl w-full overflow-hidden shadow-2xl border border-slate-100 flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-6 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-emerald-600/30 text-emerald-400 border border-emerald-500/40">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                Hệ Thống Quản Trị Điểm Đến Số Hóa Xã Đường Hoa
              </h3>
              <p className="text-xs text-slate-300">
                Nhập & xác minh dữ liệu thực địa (Tên, Tọa độ GPS, Place ID, Liên hệ, Tour, Trạng thái xác minh)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action Toolbar */}
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs shrink-0">
          <div className="flex items-center gap-2">
            <button
              onClick={handleStartCreate}
              className="px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Thêm Điểm Mới</span>
            </button>

            <button
              onClick={handleExportJson}
              className="px-3 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 font-semibold border border-slate-300 flex items-center gap-1.5 transition-colors"
              title="Xuất file JSON sao lưu"
            >
              <Download className="w-3.5 h-3.5 text-slate-500" />
              <span className="hidden sm:inline">Xuất Dữ Liệu JSON</span>
            </button>

            <button
              onClick={() => {
                if (window.confirm('Khôi phục danh sách điểm về dữ liệu mặc định của hệ thống?')) {
                  onResetDefaults();
                }
              }}
              className="px-3 py-2 rounded-xl bg-white hover:bg-red-50 text-red-700 font-semibold border border-red-200 flex items-center gap-1.5 transition-colors"
              title="Khôi phục dữ liệu ban đầu"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Khôi Phục Gốc</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            {/* Filter Verified */}
            <select
              value={filterVerified}
              onChange={(e) => setFilterVerified(e.target.value as any)}
              className="px-2.5 py-1.5 rounded-xl border border-slate-300 bg-white text-slate-700 text-xs focus:ring-2 focus:ring-emerald-500"
            >
              <option value="all">Tất cả ({spots.length})</option>
              <option value="verified">Đã xác minh GPS</option>
              <option value="pending">Đang chờ cập nhật tọa độ</option>
            </select>

            {/* Search */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm điểm..."
                className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs w-36 sm:w-48 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>
        </div>

        {/* Content Layout: Form or Table */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {isEditing ? (
            /* Editing / Create Form */
            <form onSubmit={handleSubmitForm} className="space-y-5 max-w-3xl mx-auto">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <h4 className="font-bold text-base text-slate-900 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-600" />
                  {selectedSpotId ? 'Chỉnh Sửa Thông Tin Điểm Đến' : 'Thêm Điểm Du Lịch & Văn Hóa Mới'}
                </h4>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-800"
                >
                  Quay lại danh sách
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                {/* Name */}
                <div className="sm:col-span-2">
                  <label className="block font-bold text-slate-700 mb-1">
                    Tên Địa Điểm <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name || ''}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="VD: Không Gian Lễ Hội Trà Xã Đường Hoa"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-emerald-500 font-semibold"
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Loại Địa Điểm (Phân Nhóm) <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.category || 'culture'}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as SpotCategory })}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 focus:ring-2 focus:ring-emerald-500"
                  >
                    {CATEGORY_OPTIONS.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Address */}
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Địa Chỉ Thực Tế <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.address || ''}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="VD: Thôn Đường Hoa Cương, Xã Đường Hoa, Quảng Ninh"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                {/* Coordinates (Latitude & Longitude) */}
                <div className="p-3.5 rounded-2xl bg-emerald-50/50 border border-emerald-200 sm:col-span-2 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-emerald-950 flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-emerald-700" />
                      Tọa Độ Địa Lý (GPS Thực Địa Xã Đường Hoa)
                    </span>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.isVerifiedCoordinates || false}
                        onChange={(e) => setFormData({ ...formData, isVerifiedCoordinates: e.target.checked })}
                        className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500"
                      />
                      <span className="font-bold text-xs text-emerald-900">
                        Đã xác minh tọa độ chính xác
                      </span>
                    </label>
                  </div>

                  <p className="text-[11px] text-emerald-800/80">
                    Quy tắc hệ thống: Nếu chưa đo đạc được tọa độ GPS thực địa, vui lòng để trống Vĩ độ / Kinh độ và bỏ chọn xác minh. Hệ thống sẽ hiển thị trạng thái "Đang cập nhật vị trí chính xác" thay vì phỏng đoán marker.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        Latitude (Vĩ Độ - VD: 21.3685)
                      </label>
                      <input
                        type="number"
                        step="any"
                        value={formData.lat !== null && formData.lat !== undefined ? formData.lat : ''}
                        onChange={(e) => setFormData({ ...formData, lat: e.target.value === '' ? null : parseFloat(e.target.value) })}
                        placeholder="Để trống nếu chưa xác minh"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 font-mono text-xs focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        Longitude (Kinh Độ - VD: 107.7312)
                      </label>
                      <input
                        type="number"
                        step="any"
                        value={formData.lng !== null && formData.lng !== undefined ? formData.lng : ''}
                        onChange={(e) => setFormData({ ...formData, lng: e.target.value === '' ? null : parseFloat(e.target.value) })}
                        placeholder="Để trống nếu chưa xác minh"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 font-mono text-xs focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Google Place ID & Website */}
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Google Place ID (Nếu có)</label>
                  <input
                    type="text"
                    value={formData.googlePlaceId || ''}
                    onChange={(e) => setFormData({ ...formData, googlePlaceId: e.target.value })}
                    placeholder="ChIJ..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 font-mono text-xs focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Website / Cổng Thông Tin</label>
                  <input
                    type="url"
                    value={formData.website || ''}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    placeholder="https://..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                {/* Contact & Opening Hours */}
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Số Điện Thoại / Liên Hệ</label>
                  <input
                    type="text"
                    value={formData.contact || ''}
                    onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    placeholder="VD: 0203.388.1234"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Thời Gian Hoạt Động / Giờ Mở Cửa</label>
                  <input
                    type="text"
                    value={formData.openingHours || ''}
                    onChange={(e) => setFormData({ ...formData, openingHours: e.target.value })}
                    placeholder="VD: 07:00 - 18:00 hàng ngày"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                {/* Tour Info */}
                <div className="sm:col-span-2">
                  <label className="block font-bold text-slate-700 mb-1">Thông Tin Tour / Trải Nghiệm Gắn Liền</label>
                  <input
                    type="text"
                    value={formData.tourInfo || ''}
                    onChange={(e) => setFormData({ ...formData, tourInfo: e.target.value })}
                    placeholder="VD: Tour 1 ngày làm nghệ nhân sao chè thủ công Đường Hoa"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                {/* Image URL */}
                <div className="sm:col-span-2">
                  <label className="block font-bold text-slate-700 mb-1">Đường Dẫn Ảnh Đại Diện</label>
                  <input
                    type="text"
                    value={formData.image || ''}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    placeholder="https://..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                {/* Description */}
                <div className="sm:col-span-2">
                  <label className="block font-bold text-slate-700 mb-1">Mô Tả Chi Tiết Địa Điểm</label>
                  <textarea
                    rows={4}
                    value={formData.description || ''}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Giới thiệu lịch sử, văn hóa, trải nghiệm độc đáo tại điểm đến..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs focus:ring-2 focus:ring-emerald-500 leading-relaxed"
                  />
                </div>
              </div>

              {/* Form Actions */}
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 font-semibold text-xs"
                >
                  Hủy Bỏ
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-md transition-colors"
                >
                  <Save className="w-4 h-4" />
                  <span>Lưu Dữ Liệu Địa Điểm</span>
                </button>
              </div>
            </form>
          ) : (
            /* Table of spots */
            <div className="space-y-4">
              <div className="border border-slate-200 rounded-2xl overflow-hidden">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-100 text-slate-700 border-b border-slate-200 font-bold uppercase tracking-wider text-[11px]">
                      <th className="p-3">Địa Điểm</th>
                      <th className="p-3 hidden sm:table-cell">Phân Loại</th>
                      <th className="p-3">Tọa Độ (Lat, Lng)</th>
                      <th className="p-3">Trạng Thái Xác Minh</th>
                      <th className="p-3 text-right">Thao Tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredSpots.map((spot) => (
                      <tr key={spot.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="p-3">
                          <div className="flex items-center gap-3">
                            <img
                              src={spot.image}
                              alt={spot.name}
                              className="w-10 h-10 rounded-xl object-cover shrink-0"
                            />
                            <div>
                              <strong className="font-bold text-slate-900 block">{spot.name}</strong>
                              <span className="text-slate-500 text-[11px] truncate block max-w-xs">{spot.address}</span>
                            </div>
                          </div>
                        </td>
                        <td className="p-3 hidden sm:table-cell">
                          <span className="px-2 py-0.5 rounded-md font-semibold text-[10px] bg-slate-200 text-slate-800">
                            {spot.categoryLabel}
                          </span>
                        </td>
                        <td className="p-3 font-mono text-[11px]">
                          {spot.lat !== null && spot.lng !== null ? (
                            <span className="text-emerald-800 font-semibold">
                              {spot.lat.toFixed(4)}, {spot.lng.toFixed(4)}
                            </span>
                          ) : (
                            <span className="text-amber-700 italic">Chưa có GPS</span>
                          )}
                        </td>
                        <td className="p-3">
                          {spot.isVerifiedCoordinates ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                              Đã xác minh
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full">
                              <AlertCircle className="w-3 h-3 text-amber-600" />
                              Đang cập nhật
                            </span>
                          )}
                        </td>
                        <td className="p-3 text-right space-x-1">
                          <button
                            onClick={() => handleStartEdit(spot)}
                            className="p-1.5 rounded-lg text-emerald-700 hover:bg-emerald-50 transition-colors"
                            title="Sửa địa điểm"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteSpot(spot.id)}
                            className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                            title="Xóa địa điểm"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="text-[11px] text-slate-500 italic">
                * Toàn bộ thay đổi dữ liệu của Quản trị viên được lưu tự động vào bộ nhớ và đồng bộ tức thì trên Bản Đồ Du Lịch Số Đường Hoa.
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs shrink-0">
          <span className="text-slate-500">
            Tổng cộng: <strong>{spots.length}</strong> địa điểm ({spots.filter(s => s.isVerifiedCoordinates).length} đã xác minh GPS)
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-semibold transition-colors"
          >
            Đóng
          </button>
        </div>

      </div>
    </div>
  );
};
