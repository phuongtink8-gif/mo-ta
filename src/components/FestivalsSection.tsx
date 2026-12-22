import React, { useState, useEffect, useRef } from 'react';
import { Festival, TabType } from '../types';
import { FESTIVALS_DATA } from '../data/duongHoaData';
import { Calendar, MapPin, Volume2, VolumeX, Sparkles, Compass, CheckCircle2, Music, Users, ChevronRight, Play, Pause, RotateCcw, Award, Flame, ShieldCheck, Trophy, Waves, ExternalLink, Newspaper, Camera, Eye, FolderOpen } from 'lucide-react';

interface FestivalsSectionProps {
  setActiveTab: (tab: TabType) => void;
}

/**
 * Chuẩn hóa văn bản thuyết minh sang Tiếng Việt chuẩn (vi-VN):
 * - Bảo tồn 100% đầy đủ dấu thanh tiếng Việt (ngang, huyền, sắc, hỏi, ngã, nặng).
 * - Phát âm chính xác tên riêng địa phương: Đường Hoa, Lễ hội Khỏi Kêm, Lễ hội Trà Đường Hoa, Lễ hội Đình Tó, Trà Đường Hoa.
 * - Mở rộng các từ viết tắt và con số thành chữ tiếng Việt đầy đủ để không bị đọc theo kiểu đánh vần hoặc chêm tiếng Anh.
 * - Thay thế các ký tự ngắt nhịp để câu văn lưu loát, tự nhiên, truyền cảm.
 */
const normalizeVietnameseSpeechText = (rawText: string): string => {
  if (!rawText) return '';

  let text = rawText;

  // 1. Chuẩn hóa viết tắt hành chính & tổ chức sang tiếng Việt chuẩn
  text = text.replace(/\bUBND\b/g, 'Ủy ban nhân dân');
  text = text.replace(/\bHĐND\b/g, 'Hội đồng nhân dân');
  text = text.replace(/\bOCOP\b/g, 'Ô Cốp');

  // 2. Chuẩn hóa các mốc thời gian & số lượng để phát âm rõ ràng, không đọc đánh vần
  text = text.replace(/65 năm/g, 'sáu mươi lăm năm');
  text = text.replace(/năm 1961/g, 'năm một nghìn chín trăm sáu mươi mốt');
  text = text.replace(/năm 2026/g, 'năm hai nghìn không trăm hai mươi sáu');
  text = text.replace(/giai đoạn 2026-2030/g, 'giai đoạn hai nghìn không trăm hai mươi sáu đến hai nghìn không trăm ba mươi');
  text = text.replace(/định hướng đến năm 2040/g, 'định hướng đến năm hai nghìn không trăm bốn mươi');
  text = text.replace(/12 sản phẩm/g, 'mười hai sản phẩm');
  text = text.replace(/6 sản phẩm 5 sao/g, 'sáu sản phẩm năm sao');
  text = text.replace(/4 sản phẩm 4 sao/g, 'bốn sản phẩm bốn sao');
  text = text.replace(/2 sản phẩm 3 sao/g, 'hai sản phẩm ba sao');

  // 3. Chuẩn hóa dấu câu ngắt nhịp: Dấu gạch nối/ngang biến thành dấu phẩy để ngắt nghỉ tự nhiên
  text = text.replace(/[–—]/g, ', ');
  text = text.replace(/[\"“”]/g, ' ');
  text = text.replace(/\.{3,}/g, ', ');
  text = text.replace(/\s+/g, ' ').trim();

  return text;
};

export const FestivalsSection: React.FC<FestivalsSectionProps> = ({ setActiveTab }) => {
  const [activeFestivalId, setActiveFestivalId] = useState<string>('khoi-kem');
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const synthRef = useRef<SpeechSynthesis | null>(null);
  const currentChunkIndexRef = useRef<number>(0);
  const chunksRef = useRef<string[]>([]);
  const isCancelledRef = useRef<boolean>(false);

  const currentFestival = FESTIVALS_DATA.find((f) => f.id === activeFestivalId) || FESTIVALS_DATA[0];

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      synthRef.current = window.speechSynthesis;
      // Pre-load voices
      window.speechSynthesis.getVoices();
      window.speechSynthesis.onvoiceschanged = () => {
        if (synthRef.current) {
          synthRef.current.getVoices();
        }
      };
    }
    return () => {
      isCancelledRef.current = true;
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, []);

  const stopAudio = () => {
    isCancelledRef.current = true;
    if (synthRef.current) {
      synthRef.current.cancel();
    }
    setIsPlayingAudio(false);
    setIsSpeaking(false);
    currentChunkIndexRef.current = 0;
    chunksRef.current = [];
  };

  // Tìm kiếm giọng đọc Tiếng Việt chuẩn (vi-VN), ưu tiên giọng tự nhiên rõ thanh điệu
  const getBestVietnameseVoice = (): SpeechSynthesisVoice | null => {
    if (!synthRef.current) return null;
    const voices = synthRef.current.getVoices();
    if (!voices || voices.length === 0) return null;

    // Ưu tiên 1: Giọng tiếng Việt trực tuyến/chất lượng cao (Google Tiếng Việt, Microsoft HoaiMy/NamMinh, Apple Linh/An)
    const naturalViVoice = voices.find(v => 
      (v.lang === 'vi-VN' || v.lang === 'vi_VN' || v.lang === 'vi') &&
      (v.name.includes('Natural') || v.name.includes('Online') || v.name.includes('Google') || v.name.includes('Linh') || v.name.includes('An') || v.name.includes('HoaiMy') || v.name.includes('NamMinh'))
    );
    if (naturalViVoice) return naturalViVoice;

    // Ưu tiên 2: Bất kỳ giọng nào có mã ngôn ngữ vi-VN hoặc vi
    const viVoice = voices.find(v => v.lang === 'vi-VN' || v.lang === 'vi_VN' || v.lang.toLowerCase().startsWith('vi'));
    if (viVoice) return viVoice;

    // Ưu tiên 3: Tên giọng chứa 'vietnam' hoặc 'tiếng việt'
    const namedViVoice = voices.find(v => 
      v.name.toLowerCase().includes('vietnam') || 
      v.name.toLowerCase().includes('tiếng việt') || 
      v.name.toLowerCase().includes('vietnamese')
    );
    return namedViVoice || null;
  };

  // Chia nhỏ đoạn văn bản theo ranh giới câu tự nhiên để tránh lỗi ngắt quãng trên trình duyệt
  const splitIntoSentences = (text: string): string[] => {
    const rawChunks = text.split(/(?<=[.!?;\n])\s+/);
    const result: string[] = [];
    let current = '';

    for (const chunk of rawChunks) {
      const trimmed = chunk.trim();
      if (!trimmed) continue;
      if (current.length + trimmed.length < 160) {
        current = current ? `${current} ${trimmed}` : trimmed;
      } else {
        if (current) result.push(current);
        current = trimmed;
      }
    }
    if (current) result.push(current);
    return result;
  };

  const playSpeech = (rawText: string) => {
    if (!synthRef.current) {
      setIsPlayingAudio(true);
      return;
    }

    stopAudio();
    isCancelledRef.current = false;

    // Chuẩn hóa văn bản Tiếng Việt và phân đoạn
    const normalized = normalizeVietnameseSpeechText(rawText);
    const chunks = splitIntoSentences(normalized);
    chunksRef.current = chunks;
    currentChunkIndexRef.current = 0;

    const viVoice = getBestVietnameseVoice();

    const speakChunk = (index: number) => {
      if (isCancelledRef.current || index >= chunksRef.current.length) {
        setIsPlayingAudio(false);
        setIsSpeaking(false);
        return;
      }

      const chunkText = chunksRef.current[index];
      const utterance = new SpeechSynthesisUtterance(chunkText);
      // Bắt buộc Tiếng Việt chuẩn: mã ngôn ngữ vi, vùng VN
      utterance.lang = 'vi-VN';
      // Tốc độ 0.88 giúp phát âm đầy đủ 6 dấu thanh, trầm ấm, không bị nuốt chữ hay đọc đánh vần
      utterance.rate = 0.88;
      utterance.pitch = 1.0;

      if (viVoice) {
        utterance.voice = viVoice;
      }

      utterance.onstart = () => {
        if (isCancelledRef.current) {
          synthRef.current?.cancel();
          return;
        }
        setIsPlayingAudio(true);
        setIsSpeaking(true);
      };

      utterance.onend = () => {
        if (isCancelledRef.current) return;
        currentChunkIndexRef.current = index + 1;
        speakChunk(index + 1);
      };

      utterance.onerror = (e) => {
        console.warn('Speech error on chunk:', e);
        if (isCancelledRef.current) return;
        currentChunkIndexRef.current = index + 1;
        speakChunk(index + 1);
      };

      synthRef.current?.speak(utterance);
    };

    speakChunk(0);
  };

  const toggleAudio = () => {
    if (isPlayingAudio) {
      stopAudio();
    } else {
      playSpeech(currentFestival.audioStory);
    }
  };

  return (
    <section className="py-16 bg-gradient-to-b from-white via-emerald-950/5 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 font-semibold text-xs uppercase tracking-wider border border-amber-300/50">
            <Calendar className="w-3.5 h-3.5 text-amber-700" />
            <span>Di Sản Văn Hóa Tín Ngưỡng</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-emerald-950">
            Các Lễ Hội Đặc Sắc Xã Đường Hoa
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Nơi hội tụ bản sắc đa tầng từ nghi lễ mở cửa rừng Khỏi Kêm đậm đà văn hóa Dao, hội thi sao chè tinh hoa đến không khí tráng lệ của lễ rước biển Đình Tó.
          </p>
        </div>

        {/* Festival Tabs Switcher */}
        <div className="flex flex-wrap justify-center gap-3">
          {FESTIVALS_DATA.map((fest) => {
            const isActive = fest.id === activeFestivalId;
            return (
              <button
                key={fest.id}
                onClick={() => {
                  setActiveFestivalId(fest.id);
                  stopAudio();
                }}
                className={`px-5 py-3 rounded-2xl font-bold text-xs sm:text-sm transition-all duration-200 flex items-center gap-2.5 ${
                  isActive
                    ? 'bg-emerald-950 text-emerald-100 shadow-lg shadow-emerald-950/20 border border-emerald-700/60 scale-105'
                    : 'bg-white text-slate-700 hover:bg-emerald-50 border border-slate-200'
                }`}
              >
                <Calendar className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-emerald-700'}`} />
                <span>{fest.name}</span>
              </button>
            );
          })}
        </div>

        {/* Main Festival Detail View */}
        <div className="bg-white rounded-3xl border border-emerald-900/10 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          
          {/* Left Media & Audio Section with 2 Photo Frames */}
          <div className="lg:col-span-5 bg-gradient-to-b from-emerald-950 via-emerald-900 to-teal-950 p-4 sm:p-5 flex flex-col justify-between gap-4 border-b lg:border-b-0 lg:border-r border-emerald-800/40">
            
            {/* Top ethnicity badge & header info */}
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-900/90 text-amber-300 font-semibold text-xs border border-emerald-700/60 shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                {currentFestival.ethnicity}
              </span>
              <span className="text-[11px] font-medium text-emerald-300/90 flex items-center gap-1.5">
                <Camera className="w-3.5 h-3.5 text-emerald-400" />
                2 Khung ảnh tư liệu
              </span>
            </div>

            {/* 2 Photo Frames Container with Standard Web Aspect Ratios */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5 flex-1">
              
              {/* Frame 1: Nghi Lễ & Khung Cảnh Chính */}
              <div className="group/frame relative aspect-[16/10] sm:aspect-[4/3] lg:aspect-[16/10] rounded-2xl overflow-hidden bg-emerald-950 border border-emerald-700/60 shadow-md shadow-emerald-950/40">
                <img
                  src={currentFestival.image}
                  alt={currentFestival.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover/frame:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-950/20 to-transparent pointer-events-none"></div>
                
                {/* Frame Badge */}
                <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-emerald-950/85 backdrop-blur-md text-[10px] sm:text-xs font-bold text-amber-300 border border-emerald-700/60 shadow-xs flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
                  <span>Khung cảnh & Nghi Lễ</span>
                </div>

                {/* Caption / Google Drive Album Link */}
                {currentFestival.driveFolderUrl ? (
                  <a
                    href={currentFestival.driveFolderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute bottom-2 left-2 right-2 px-2.5 py-1.5 rounded-xl bg-emerald-950/90 hover:bg-emerald-900 backdrop-blur-md border border-emerald-500/70 text-[11px] text-emerald-100 hover:text-white font-medium flex items-center justify-between gap-1.5 transition-all shadow-md group/drive"
                    title="Mở thư mục ảnh tư liệu gốc trên Google Drive"
                  >
                    <span className="truncate group-hover/drive:underline">
                      {currentFestival.imageCaption || currentFestival.name}
                    </span>
                    <span className="shrink-0 flex items-center gap-1 text-[10px] text-amber-300 font-bold bg-emerald-800/80 px-1.5 py-0.5 rounded-md border border-amber-300/40">
                      <FolderOpen className="w-3 h-3 text-amber-300" />
                      <span>Drive</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </span>
                  </a>
                ) : (
                  <div className="absolute bottom-2 left-2 right-2 px-2.5 py-1.5 rounded-xl bg-emerald-950/85 backdrop-blur-md border border-emerald-700/50 text-[11px] text-emerald-100 font-medium truncate">
                    {currentFestival.imageCaption || currentFestival.name}
                  </div>
                )}
              </div>

              {/* Frame 2: Bản Sắc Văn Hóa & Hội Nghệ Thuật */}
              <div className="group/frame relative aspect-[16/10] sm:aspect-[4/3] lg:aspect-[16/10] rounded-2xl overflow-hidden bg-emerald-950 border border-emerald-700/60 shadow-md shadow-emerald-950/40">
                <img
                  src={currentFestival.secondaryImage || currentFestival.image}
                  alt={currentFestival.secondaryImageCaption || currentFestival.subtitle}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover/frame:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-950/20 to-transparent pointer-events-none"></div>
                
                {/* Frame Badge */}
                <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-emerald-950/85 backdrop-blur-md text-[10px] sm:text-xs font-bold text-emerald-200 border border-emerald-700/60 shadow-xs flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  <span>Bản Sắc Văn Hóa & Nghệ Thuật</span>
                </div>

                {/* Caption / Google Drive Album Link */}
                {currentFestival.secondaryDriveFolderUrl ? (
                  <a
                    href={currentFestival.secondaryDriveFolderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute bottom-2 left-2 right-2 px-2.5 py-1.5 rounded-xl bg-emerald-950/90 hover:bg-emerald-900 backdrop-blur-md border border-emerald-500/70 text-[11px] text-emerald-100 hover:text-white font-medium flex items-center justify-between gap-1.5 transition-all shadow-md group/drive"
                    title="Mở thư mục ảnh tư liệu gốc trên Google Drive"
                  >
                    <span className="truncate group-hover/drive:underline">
                      {currentFestival.secondaryImageCaption || currentFestival.subtitle}
                    </span>
                    <span className="shrink-0 flex items-center gap-1 text-[10px] text-amber-300 font-bold bg-emerald-800/80 px-1.5 py-0.5 rounded-md border border-amber-300/40">
                      <FolderOpen className="w-3 h-3 text-amber-300" />
                      <span>Drive</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </span>
                  </a>
                ) : (
                  <div className="absolute bottom-2 left-2 right-2 px-2.5 py-1.5 rounded-xl bg-emerald-950/85 backdrop-blur-md border border-emerald-700/50 text-[11px] text-emerald-100 font-medium truncate">
                    {currentFestival.secondaryImageCaption || currentFestival.subtitle}
                  </div>
                )}
              </div>

            </div>

            {/* Audio Story Player Bar */}
            <div className="p-3.5 rounded-2xl bg-emerald-950/95 backdrop-blur-md border border-emerald-700/60 text-white space-y-2.5 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Volume2 className="w-4 h-4 text-amber-400 animate-pulse shrink-0" />
                  <span className="text-xs font-bold text-amber-200">Thuyết Minh Âm Thanh</span>
                  <span className="text-[10px] font-semibold text-emerald-300 bg-emerald-900/90 px-2 py-0.5 rounded-md border border-emerald-700/60 flex items-center gap-1">
                    <span>🇻🇳</span>
                    <span>Tiếng Việt (vi-VN)</span>
                  </span>
                </div>
                <button
                  onClick={toggleAudio}
                  lang="vi"
                  title="Nghe thuyết minh tiếng Việt chuẩn (vi-VN) - Phát âm đầy đủ dấu thanh các địa danh Đường Hoa, Lễ hội Khỏi Kêm, Lễ hội Đình Tó, Trà Đường Hoa"
                  className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-amber-950 font-bold text-xs transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer"
                >
                  {isPlayingAudio ? (
                    <>
                      <VolumeX className="w-3.5 h-3.5" />
                      <span>Dừng Nghe</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Nghe Thuyết Minh</span>
                    </>
                  )}
                </button>
              </div>

              {isPlayingAudio ? (
                <div className="p-3 bg-emerald-900/90 rounded-xl text-xs text-emerald-100 leading-relaxed border border-emerald-700/60 animate-fade-in space-y-2" lang="vi">
                  <div className="max-h-40 overflow-y-auto pr-1 text-slate-100 text-[11px] leading-relaxed scrollbar-thin">
                    <p className="whitespace-pre-line italic">"{currentFestival.audioStory}"</p>
                  </div>
                  <div className="pt-1 border-t border-emerald-800/80 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-3 bg-amber-400 animate-bounce"></span>
                      <span className="w-1.5 h-5 bg-amber-400 animate-bounce delay-75"></span>
                      <span className="w-1.5 h-2 bg-amber-400 animate-bounce delay-150"></span>
                      <span className="text-[10px] font-semibold text-amber-300 ml-1">
                        Đang phát giọng đọc Tiếng Việt chuẩn (vi-VN)...
                      </span>
                    </div>
                    <button
                      onClick={stopAudio}
                      className="text-[10px] text-emerald-300 hover:text-white underline cursor-pointer"
                    >
                      Dừng đọc
                    </button>
                  </div>
                </div>
              ) : (
                <p className="text-[11px] text-emerald-300/80 line-clamp-2" lang="vi">
                  Bấm "Nghe Thuyết Minh" để lắng nghe giọng đọc Tiếng Việt chuẩn (vi-VN), phát âm chuẩn dấu thanh các địa danh và giai thoại di sản lễ hội {currentFestival.name}.
                </p>
              )}
            </div>

          </div>

          {/* Right Details Content */}
          <div className="lg:col-span-7 p-6 sm:p-10 space-y-6 flex flex-col justify-between">
            
            <div className="space-y-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="text-amber-600 font-bold text-xs uppercase tracking-wider block">
                    {currentFestival.timeOfYear}
                  </span>
                  {currentFestival.id === 'khoi-kem' && (
                    <>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 font-bold text-[11px] border border-emerald-300">
                        <Sparkles className="w-3 h-3 text-emerald-700" />
                        Nghi Lễ Mở Cửa Rừng
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-bold text-[11px] border border-amber-300">
                        <Music className="w-3 h-3 text-amber-700" />
                        Chủ đề: “Tình Yêu Của Rừng”
                      </span>
                    </>
                  )}
                  {currentFestival.id === 'dinh-to' && (
                    <>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-900 font-bold text-[11px] border border-blue-300">
                        <Sparkles className="w-3 h-3 text-blue-700" />
                        Nghi Lễ Tiễn Tàu Ra Sông
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-bold text-[11px] border border-amber-300">
                        <Users className="w-3 h-3 text-amber-700" />
                        Lễ Cầu Ngư & Rước Biển
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 font-bold text-[11px] border border-emerald-300">
                        <Award className="w-3 h-3 text-emerald-700" />
                        Hội Đua Thuyền Rồng
                      </span>
                    </>
                  )}
                  {currentFestival.id === 'tra-duong-hoa' && (
                    <>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 font-bold text-[11px] border border-emerald-300">
                        <Sparkles className="w-3 h-3 text-emerald-700" />
                        Tinh Hoa Trà Đường Hoa
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-bold text-[11px] border border-amber-300">
                        <Award className="w-3 h-3 text-amber-700" />
                        Hội Thi Hái & Sao Chè
                      </span>
                    </>
                  )}
                </div>
                
                <div className="flex flex-wrap items-center justify-between gap-3 mt-1">
                  {currentFestival.articleUrl ? (
                    <a
                      href={currentFestival.articleUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/title inline-flex items-center gap-2 text-emerald-950 hover:text-emerald-700 transition-colors"
                      title={
                        currentFestival.articleUrl.includes('drive.google.com')
                          ? `Mở thư mục ảnh & tư liệu Google Drive: ${currentFestival.name}`
                          : (currentFestival.newsSource ? `Đọc bài viết trên ${currentFestival.newsSource.publisher}: ${currentFestival.newsSource.title}` : `Xem thông tin về ${currentFestival.name}`)
                      }
                    >
                      <h3 className="font-display font-bold text-2xl sm:text-3xl group-hover/title:underline decoration-emerald-600 underline-offset-4 flex items-center gap-2">
                        <span>{currentFestival.name}</span>
                        <ExternalLink className="w-5 h-5 text-emerald-600 group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 transition-transform shrink-0" />
                      </h3>
                    </a>
                  ) : (
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-emerald-950">
                      {currentFestival.name}
                    </h3>
                  )}
                </div>

                <p className="text-emerald-800 font-medium text-sm sm:text-base mt-1.5 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100/90 text-emerald-900 font-bold text-xs sm:text-sm border border-emerald-300/80 shadow-xs">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    {currentFestival.subtitle}
                  </span>
                </p>
              </div>

              {/* Description */}
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                {currentFestival.description}
              </p>

              {/* PHẦN LỄ: CEREMONIAL RITUALS (If available) */}
              {currentFestival.ceremonies && currentFestival.ceremonies.length > 0 && (
                <div className="space-y-3 pt-2 bg-gradient-to-br from-amber-50/80 to-amber-100/30 p-4 rounded-2xl border border-amber-200/80">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-600"></span>
                    <h4 className="font-bold text-xs uppercase tracking-wider text-amber-950 flex items-center gap-1.5">
                      <Flame className="w-3.5 h-3.5 text-amber-700" />
                      <span>PHẦN LỄ: Nghi Thức Truyền Thống & Dâng Hương</span>
                    </h4>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {currentFestival.ceremonies.map((ceremony, cIdx) => (
                      <div key={cIdx} className="bg-white/90 backdrop-blur-xs p-3 rounded-xl border border-amber-200/60 shadow-2xs space-y-1">
                        <div className="font-bold text-xs text-amber-950 flex items-center gap-1.5">
                          <ShieldCheck className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                          <span>{ceremony.title}</span>
                        </div>
                        <p className="text-[11px] text-slate-700 leading-relaxed">
                          {ceremony.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* PHẦN HỘI: FOLK GAMES & ACTIVITIES (If available) */}
              {currentFestival.folkGames && currentFestival.folkGames.length > 0 && (
                <div className="space-y-3 pt-2 bg-gradient-to-br from-emerald-50/80 to-teal-50/40 p-4 rounded-2xl border border-emerald-200/80">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                    <h4 className="font-bold text-xs uppercase tracking-wider text-emerald-950 flex items-center gap-1.5">
                      <Trophy className="w-3.5 h-3.5 text-emerald-700" />
                      <span>PHẦN HỘI: Chuỗi Trò Chơi Dân Gian Đặc Sắc</span>
                    </h4>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {currentFestival.folkGames.map((game, gIdx) => (
                      <div key={gIdx} className="bg-white/90 backdrop-blur-xs p-3 rounded-xl border border-emerald-200/60 shadow-2xs space-y-1">
                        <div className="font-bold text-xs text-emerald-950 flex items-center gap-1.5">
                          <Users className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{game.title}</span>
                        </div>
                        <p className="text-[11px] text-slate-700 leading-relaxed">
                          {game.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Highlights Checklist - Only displayed if ceremonies are not detailed */}
              {(!currentFestival.ceremonies || currentFestival.ceremonies.length === 0) && currentFestival.highlights && currentFestival.highlights.length > 0 && (
                <div className="space-y-2 pt-2">
                  <h4 className="font-semibold text-xs uppercase tracking-wider text-emerald-950">
                    Hoạt Động Nổi Bật Lễ Hội:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {currentFestival.highlights.map((item, index) => (
                      <div key={index} className="flex items-center gap-2 p-2 rounded-lg bg-emerald-50/60 text-emerald-950 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Traditions Breakdown */}
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {currentFestival.traditions.map((trad, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                    <h5 className="font-semibold text-xs text-emerald-900 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      <span>{trad.title}</span>
                    </h5>
                    <p className="text-[11px] text-slate-600 leading-normal">
                      {trad.detail}
                    </p>
                  </div>
                ))}
              </div>

            </div>

            {/* Bottom Actions */}
            <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-slate-500">
                Bạn muốn tham gia lễ hội này?
              </div>
              <button
                onClick={() => setActiveTab('tours')}
                className="px-5 py-2.5 rounded-xl bg-emerald-950 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition-colors"
              >
                <span>Đặt Tour Lễ Hội Trải Nghiệm</span>
                <ChevronRight className="w-4 h-4 text-amber-400" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
