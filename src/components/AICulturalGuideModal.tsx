import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { Sparkles, Send, Bot, User, X, Leaf, ExternalLink, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface AICulturalGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AICulturalGuideModal: React.FC<AICulturalGuideModalProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: 'Xin chào! Tôi là “TRỢ LÝ AI VĂN HÓA ĐƯỜNG HOA” – trợ lý thông tin chính thức trên nền tảng số về văn hóa, du lịch, lịch sử, con người, vùng chè và các sản phẩm đặc trưng của xã Đường Hoa, TP Quảng Ninh.\n\nTôi sẵn sàng hỗ trợ bạn tra cứu thông tin chính xác, có căn cứ và cập nhật nhất:\n• Khám phá Đường Hoa: Vị trí, địa lý, thiên nhiên, văn hóa và đời sống cộng đồng\n• Vùng chè 65 năm: Lịch sử thành lập nông trường từ năm 1961, quy trình chế biến sao chảo gang và 12 sản phẩm OCOP\n• Lễ hội di sản: Lễ hội Khỏi Kêm (Mở cửa rừng), Lễ hội Trà Đường Hoa, Lễ hội Đình Tó (tiễn tàu ra sông)\n• Bản đồ số & Điểm đến du lịch đã được xác minh trên hệ thống',
      timestamp: 'Ngay bây giờ',
    },
  ]);
  const [inputPrompt, setInputPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  if (!isOpen) return null;

  const quickPrompts = [
    'Đường Hoa có gì?',
    'Lịch sử 65 năm vùng chè Đường Hoa',
    'Lễ hội Khỏi Kêm – Mở cửa rừng có ý nghĩa gì?',
    'Lễ hội Đình Tó và nghi lễ tiễn tàu ra sông',
    'Các sản phẩm Trà Đường Hoa OCOP đã được xác minh',
  ];

  const handleSendMessage = async (textToSend?: string) => {
    const prompt = textToSend || inputPrompt;
    if (!prompt.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: 'user-' + Date.now(),
      sender: 'user',
      text: prompt,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputPrompt('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai-guide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: prompt,
          chatHistory: messages.map((m) => ({ sender: m.sender, text: m.text })),
        }),
      });

      const data = await res.json();
      const botMsg: ChatMessage = {
        id: 'bot-' + Date.now(),
        sender: 'assistant',
        text: data.reply || 'Cảm ơn bạn đã quan tâm. Xã Đường Hoa luôn hân hoan chào đón bạn!',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sources: Array.isArray(data.sources) && data.sources.length > 0 ? data.sources : undefined,
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (error) {
      console.error('AI Guide Error:', error);
      const errorMsg: ChatMessage = {
        id: 'bot-err-' + Date.now(),
        sender: 'assistant',
        text: 'Hiện tôi chưa tìm thấy nguồn thông tin đáng tin cậy để trả lời chính xác câu hỏi này. Bạn có thể tra cứu thông tin chính thức trên Bản đồ số hoặc liên hệ UBND Xã Đường Hoa để được hỗ trợ.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div className="bg-emerald-950 rounded-3xl max-w-3xl w-full h-[88vh] flex flex-col justify-between border border-emerald-700/60 shadow-2xl overflow-hidden relative text-white">
        
        {/* Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-emerald-900 via-teal-950 to-emerald-900 border-b border-emerald-800/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-amber-950 flex items-center justify-center border border-amber-300/80 shadow-md">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display font-bold text-base text-amber-200">
                  TRỢ LÝ AI VĂN HÓA ĐƯỜNG HOA
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-emerald-400" />
                  Chính Thức
                </span>
              </div>
              <p className="text-[11px] text-emerald-300/90">
                Trợ lý số về văn hóa, lịch sử, lễ hội, vùng chè và con người xã Đường Hoa, tỉnh Quảng Ninh
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-emerald-900/80 hover:bg-emerald-800 text-emerald-200 hover:text-white transition-colors border border-emerald-700/50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Message Feed */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-emerald-950/90">
          
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs shrink-0 ${
                  msg.sender === 'user'
                    ? 'bg-amber-500 text-amber-950 font-bold'
                    : 'bg-emerald-800 text-emerald-200 border border-emerald-600/40'
                }`}
              >
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4 text-emerald-300" />}
              </div>

              <div
                className={`max-w-[85%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-amber-500 text-amber-950 font-medium rounded-tr-none shadow-md'
                    : 'bg-emerald-900/80 border border-emerald-800/80 text-emerald-100 rounded-tl-none shadow-inner'
                }`}
              >
                <p className="whitespace-pre-line">{msg.text}</p>

                {/* Display Web Citations & Sources if available */}
                {msg.sources && msg.sources.length > 0 && (
                  <div className="mt-3 pt-2.5 border-t border-emerald-800/60 space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300/80 block">
                      📌 Nguồn trích dẫn xác minh:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {msg.sources.map((src, idx) => (
                        <a
                          key={idx}
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] text-emerald-200 hover:text-white bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-700/60 hover:border-emerald-500 transition-colors"
                        >
                          <span className="truncate max-w-[200px]">{src.title}</span>
                          <ExternalLink className="w-2.5 h-2.5 text-emerald-400 shrink-0" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                <span className={`text-[10px] block mt-1.5 opacity-60 ${msg.sender === 'user' ? 'text-amber-950' : 'text-emerald-300'}`}>
                  {msg.timestamp}
                </span>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-emerald-800 text-emerald-200 flex items-center justify-center shrink-0 border border-emerald-600/40">
                <Bot className="w-4 h-4 animate-spin" />
              </div>
              <div className="bg-emerald-900/80 border border-emerald-800 p-3 rounded-2xl text-xs text-emerald-300 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
                <span>Trợ lý AI Văn Hóa Đường Hoa đang đối chiếu dữ liệu xác thực...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-4 py-2.5 bg-emerald-900/60 border-t border-emerald-800/60 overflow-x-auto whitespace-nowrap space-x-2">
          {quickPrompts.map((qp, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(qp)}
              className="inline-block px-3 py-1.5 rounded-full bg-emerald-800/70 hover:bg-emerald-700 text-[11px] text-emerald-200 border border-emerald-700/50 transition-colors"
            >
              💬 {qp}
            </button>
          ))}
        </div>

        {/* Input Box */}
        <div className="p-4 bg-emerald-950 border-t border-emerald-800/80 flex items-center gap-2">
          <input
            type="text"
            value={inputPrompt}
            onChange={(e) => setInputPrompt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Hỏi về văn hóa, lịch sử vùng chè 65 năm, lễ hội, sản phẩm trà Đường Hoa..."
            className="flex-1 bg-emerald-900/80 border border-emerald-700/60 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-emerald-400/60 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />

          <button
            onClick={() => handleSendMessage()}
            disabled={isLoading || !inputPrompt.trim()}
            className="p-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-amber-950 font-bold transition-all disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};

