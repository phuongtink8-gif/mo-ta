import React, { useState, useEffect } from 'react';
import { UserPhoto, Review } from '../types';
import { DEFAULT_USER_PHOTOS } from '../data/duongHoaData';
import { Camera, Star, Heart, PlusCircle, MessageSquare, MapPin, Upload, Check, ThumbsUp, X, Filter } from 'lucide-react';

export const ReviewsAndPhotoGallery: React.FC = () => {
  const [photos, setPhotos] = useState<UserPhoto[]>(DEFAULT_USER_PHOTOS);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  // Modals
  const [uploadModalOpen, setUploadModalOpen] = useState<boolean>(false);
  const [reviewModalOpen, setReviewModalOpen] = useState<boolean>(false);
  const [selectedLightboxPhoto, setSelectedLightboxPhoto] = useState<UserPhoto | null>(null);

  // Photo Upload Form States
  const [authorName, setAuthorName] = useState('');
  const [photoTitle, setPhotoTitle] = useState('');
  const [photoLocation, setPhotoLocation] = useState('Đồi Chè Đường Hoa');
  const [photoCategory, setPhotoCategory] = useState<UserPhoto['category']>('tea_hill');
  const [photoUrlInput, setPhotoUrlInput] = useState('');
  const [photoDescription, setPhotoDescription] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  // Review Form States
  const [reviewerName, setReviewerName] = useState('');
  const [reviewRating, setReviewRating] = useState<number>(5);
  const [reviewCategory, setReviewCategory] = useState('Đồi Chè & Cảnh Quan');
  const [reviewComment, setReviewComment] = useState('');
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

  // Fetch initial photos and reviews
  useEffect(() => {
    fetchPhotos();
    fetchReviews();
  }, []);

  const fetchPhotos = async () => {
    try {
      const res = await fetch('/api/photos');
      const data = await res.json();
      if (data.photos && Array.isArray(data.photos)) {
        const mergedPhotos = data.photos.map((p: UserPhoto) => {
          const defaultMatch = DEFAULT_USER_PHOTOS.find(dp => dp.id === p.id);
          if (defaultMatch) {
            return { ...p, imageUrl: defaultMatch.imageUrl };
          }
          return p;
        });
        setPhotos(mergedPhotos);
      }
    } catch (error) {
      console.error('Error fetching photos:', error);
    }
  };

  const fetchReviews = async () => {
    try {
      const res = await fetch('/api/reviews');
      const data = await res.json();
      if (data.reviews) setReviews(data.reviews);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    }
  };

  const handleLikePhoto = async (photoId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const res = await fetch('/api/photos/like', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ photoId }),
      });
      const data = await res.json();
      if (data.success) {
        setPhotos(photos.map((p) => (p.id === photoId ? { ...p, likes: data.likes } : p)));
      }
    } catch (error) {
      console.error('Like error:', error);
    }
  };

  // Handle local image file upload preview conversion
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoUrlInput(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadPhotoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!photoTitle || !photoUrlInput || !authorName) return;

    setIsUploading(true);
    try {
      const categoryLabels: Record<string, string> = {
        tea_hill: 'Đồi Chè Xanh Mướt',
        khoi_kem: 'Lễ Hội Khỏi Kêm',
        tra_festival: 'Lễ Hội Trà',
        dinh_to: 'Lễ Hội Đình Tó',
        general: 'Cảnh Quan Đường Hoa',
      };

      const res = await fetch('/api/photos/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          author: authorName,
          title: photoTitle,
          location: photoLocation,
          category: photoCategory,
          categoryLabel: categoryLabels[photoCategory] || 'Ảnh Du Khách',
          imageUrl: photoUrlInput,
          description: photoDescription,
        }),
      });

      const data = await res.json();
      if (data.success) {
        fetchPhotos();
        setUploadModalOpen(false);
        // Reset form
        setAuthorName('');
        setPhotoTitle('');
        setPhotoUrlInput('');
        setPhotoDescription('');
      }
    } catch (error) {
      alert('Không thể tải ảnh lên. Vui lòng thử lại!');
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName || !reviewComment) return;

    setIsSubmittingReview(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          author: reviewerName,
          rating: reviewRating,
          category: reviewCategory,
          comment: reviewComment,
        }),
      });

      const data = await res.json();
      if (data.success) {
        fetchReviews();
        setReviewModalOpen(false);
        setReviewerName('');
        setReviewComment('');
      }
    } catch (error) {
      alert('Có lỗi khi gửi đánh giá. Rất mong quý khách thử lại!');
    } finally {
      setIsSubmittingReview(false);
    }
  };

  const filteredPhotos = photos.filter((p) => {
    if (activeCategory === 'all') return true;
    return p.category === activeCategory;
  });

  return (
    <section className="py-16 bg-gradient-to-b from-slate-50 via-white to-emerald-950/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* PART 1: PHOTO GALLERY & SHARING */}
        <div className="space-y-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-slate-200">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-semibold text-xs uppercase tracking-wider mb-2">
                <Camera className="w-3.5 h-3.5 text-emerald-600" />
                <span>Góc Ảnh Trực Tuyến Du Khách</span>
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-emerald-950">
                Thư Viện Ảnh & Chia Sẻ Khoảnh Khắc Đường Hoa
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm mt-1">
                Nơi du khách trực tuyến tải lên những góc ảnh đồi chè, khoảnh khắc Lễ hội Khỏi Kêm và lễ hội Đình Tó rực rỡ
              </p>
            </div>

            <button
              onClick={() => setUploadModalOpen(true)}
              className="px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2 shrink-0"
            >
              <Upload className="w-4 h-4 text-amber-300" />
              <span>Chia Sẻ Ảnh Của Bạn</span>
            </button>
          </div>

          {/* Photo Category Filter Chips */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                activeCategory === 'all' ? 'bg-emerald-950 text-white shadow-md' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              Tất Cả Ảnh ({photos.length})
            </button>
            <button
              onClick={() => setActiveCategory('tea_hill')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                activeCategory === 'tea_hill' ? 'bg-emerald-950 text-white shadow-md' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              🍃 Đồi Chè
            </button>
            <button
              onClick={() => setActiveCategory('khoi_kem')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                activeCategory === 'khoi_kem' ? 'bg-emerald-950 text-white shadow-md' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              ⛩️ Lễ Hội Khỏi Kêm
            </button>
            <button
              onClick={() => setActiveCategory('tra_festival')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                activeCategory === 'tra_festival' ? 'bg-emerald-950 text-white shadow-md' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              🍵 Lễ Hội Trà
            </button>
            <button
              onClick={() => setActiveCategory('dinh_to')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                activeCategory === 'dinh_to' ? 'bg-emerald-950 text-white shadow-md' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              ⚓ Lễ Hội Đình Tó
            </button>
          </div>

          {/* Photos Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredPhotos.map((photo) => (
              <div
                key={photo.id}
                onClick={() => setSelectedLightboxPhoto(photo)}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 overflow-hidden bg-slate-100">
                    <img
                      src={photo.imageUrl}
                      alt={photo.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 p-0"
                    />
                    <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-sm text-white text-[10px] font-semibold px-2.5 py-1 rounded-full border border-white/20">
                      {photo.categoryLabel}
                    </div>

                    {/* Like Counter Overlay */}
                    <button
                      onClick={(e) => handleLikePhoto(photo.id, e)}
                      className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-bold text-slate-800 flex items-center gap-1 hover:scale-110 active:scale-95 transition-transform shadow-md"
                    >
                      <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                      <span>{photo.likes}</span>
                    </button>
                  </div>

                  <div className="p-4 space-y-1.5">
                    <h4 className="font-bold text-sm text-slate-900 group-hover:text-emerald-700 transition-colors line-clamp-1">
                      {photo.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 flex items-center gap-1 line-clamp-1">
                      <MapPin className="w-3 h-3 text-emerald-600" />
                      <span>{photo.location}</span>
                    </p>
                    {photo.description && (
                      <p className="text-xs text-slate-600 line-clamp-2 pt-1">
                        "{photo.description}"
                      </p>
                    )}
                  </div>
                </div>

                <div className="px-4 pb-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Tác giả: {photo.author}</span>
                  <span>{photo.date}</span>
                </div>

              </div>
            ))}
          </div>

        </div>

        {/* PART 2: TOURIST REVIEWS & FEEDBACK */}
        <div className="space-y-8 pt-8 border-t border-slate-200">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 font-semibold text-xs uppercase tracking-wider mb-2">
                <Star className="w-3.5 h-3.5 text-amber-600 fill-amber-600" />
                <span>Cảm Nhận Du Khách</span>
              </div>
              <h2 className="font-display font-bold text-3xl text-emerald-950">
                Đánh Giá Trải Nghiệm Thực Tế
              </h2>
            </div>

            <button
              onClick={() => setReviewModalOpen(true)}
              className="px-5 py-2.5 rounded-xl bg-emerald-950 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4 text-amber-400" />
              <span>Viết Đánh Giá Của Bạn</span>
            </button>
          </div>

          {/* Reviews List */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((rev) => (
              <div key={rev.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={rev.avatar} alt={rev.author} className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">{rev.author}</h4>
                      <span className="text-[11px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-medium">
                        {rev.category}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`}
                    />
                  ))}
                </div>

                <p className="text-xs text-slate-600 leading-relaxed italic">
                  "{rev.comment}"
                </p>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="flex items-center gap-1 text-emerald-600 font-semibold">
                    <Check className="w-3 h-3" /> Du khách thực tế
                  </span>
                  <span>{rev.date}</span>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>

      {/* Upload Photo Modal */}
      {uploadModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-5 relative shadow-2xl border border-slate-200">
            <button
              onClick={() => setUploadModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">Thư viện cộng đồng</span>
              <h3 className="font-display font-bold text-2xl text-emerald-950">
                Chia Sẻ Ảnh Du Lịch Đường Hoa
              </h3>
            </div>

            <form onSubmit={handleUploadPhotoSubmit} className="space-y-4 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Tên Tác Giả / Người Chụp *</label>
                <input
                  type="text"
                  required
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="Ví dụ: Nguyễn Hoàng Anh"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Tên Bức Ảnh / Tiêu Đề *</label>
                <input
                  type="text"
                  required
                  value={photoTitle}
                  onChange={(e) => setPhotoTitle(e.target.value)}
                  placeholder="Ví dụ: Hoàng hôn trên đồi chè Khỏi Kêm"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Chủ đề ảnh *</label>
                  <select
                    value={photoCategory}
                    onChange={(e) => setPhotoCategory(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white outline-none"
                  >
                    <option value="tea_hill">Đồi Chè Xanh Mướt</option>
                    <option value="khoi_kem">Lễ Hội Khỏi Kêm</option>
                    <option value="tra_festival">Lễ Hội Trà</option>
                    <option value="dinh_to">Lễ Hội Đình Tó</option>
                    <option value="general">Cảnh Quan Chung</option>
                  </select>
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Vị trí chụp</label>
                  <input
                    type="text"
                    value={photoLocation}
                    onChange={(e) => setPhotoLocation(e.target.value)}
                    placeholder="Ví dụ: Thôn 3 Đường Hoa"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 outline-none"
                  />
                </div>
              </div>

              {/* Upload image option: Choose file or paste URL */}
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Tải ảnh từ thiết bị hoặc dán URL ảnh *</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="w-full text-xs text-slate-500 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-emerald-100 file:text-emerald-800 hover:file:bg-emerald-200 cursor-pointer mb-2"
                />
                <input
                  type="text"
                  value={photoUrlInput}
                  onChange={(e) => setPhotoUrlInput(e.target.value)}
                  placeholder="Hoặc dán URL hình ảnh https://..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 outline-none"
                />
              </div>

              {photoUrlInput && (
                <div className="h-36 rounded-xl overflow-hidden bg-slate-100 border">
                  <img src={photoUrlInput} alt="Preview" className="w-full h-full object-cover" />
                </div>
              )}

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Mô tả câu chuyện bức ảnh</label>
                <textarea
                  rows={2}
                  value={photoDescription}
                  onChange={(e) => setPhotoDescription(e.target.value)}
                  placeholder="Cảm nhận của bạn khi chụp khoảnh khắc này..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={isUploading}
                className="w-full py-3 rounded-xl bg-emerald-800 text-white font-bold text-xs hover:bg-emerald-700 transition-colors shadow-md"
              >
                {isUploading ? 'Đang tải lên...' : 'Đăng Ảnh Lên Thư Viện'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Review Modal */}
      {reviewModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-5 relative shadow-2xl">
            <button
              onClick={() => setReviewModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <span className="text-xs font-bold text-amber-600 uppercase">Gửi cảm nhận</span>
              <h3 className="font-display font-bold text-2xl text-emerald-950">
                Viết Đánh Giá Du Lịch
              </h3>
            </div>

            <form onSubmit={handleSubmitReview} className="space-y-4 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Tên Của Bạn *</label>
                <input
                  type="text"
                  required
                  value={reviewerName}
                  onChange={(e) => setReviewerName(e.target.value)}
                  placeholder="Ví dụ: Phạm Minh Hoàng"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 outline-none"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Chấm điểm sao (1 - 5 sao)</label>
                <div className="flex gap-2 text-amber-400">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star)}
                      className="p-1 focus:outline-none"
                    >
                      <Star
                        className={`w-6 h-6 ${star <= reviewRating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Nội dung đánh giá *</label>
                <textarea
                  rows={4}
                  required
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Chia sẻ trải nghiệm của bạn về đồi chè, lễ hội hoặc đặc sản chè Đường Hoa..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmittingReview}
                className="w-full py-3 rounded-xl bg-emerald-950 text-white font-bold text-xs hover:bg-emerald-800 transition-colors shadow-md"
              >
                {isSubmittingReview ? 'Đang gửi...' : 'Gửi Đánh Giá Ngay'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Lightbox Modal for Photo */}
      {selectedLightboxPhoto && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="max-w-4xl w-full bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-800 relative text-white">
            <button
              onClick={() => setSelectedLightboxPhoto(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 hover:bg-black text-white"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-8 bg-black flex items-center justify-center max-h-[70vh]">
                <img
                  src={selectedLightboxPhoto.imageUrl}
                  alt={selectedLightboxPhoto.title}
                  className="max-h-[70vh] w-full object-contain"
                />
              </div>

              <div className="md:col-span-4 p-6 space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <span className="text-[10px] font-bold text-amber-400 bg-amber-950/80 px-2.5 py-1 rounded-full border border-amber-800/50">
                    {selectedLightboxPhoto.categoryLabel}
                  </span>
                  <h3 className="font-display font-bold text-xl text-emerald-100">
                    {selectedLightboxPhoto.title}
                  </h3>
                  <p className="text-xs text-slate-400 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{selectedLightboxPhoto.location}</span>
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed italic">
                    "{selectedLightboxPhoto.description}"
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-slate-400 block text-[10px]">Tác giả</span>
                    <strong className="text-emerald-300">{selectedLightboxPhoto.author}</strong>
                  </div>

                  <button
                    onClick={(e) => handleLikePhoto(selectedLightboxPhoto.id, e)}
                    className="px-3 py-1.5 rounded-xl bg-rose-500/20 text-rose-300 font-bold flex items-center gap-1.5 hover:bg-rose-500/30"
                  >
                    <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
                    <span>{selectedLightboxPhoto.likes} Lượt thích</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
