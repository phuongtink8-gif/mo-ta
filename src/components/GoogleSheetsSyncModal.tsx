import React, { useState, useEffect } from 'react';
import {
  FileSpreadsheet,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Send,
  RefreshCw,
  ExternalLink,
  Sliders,
  Code,
  ListOrdered,
  X,
  Sparkles,
  HelpCircle,
  Clock,
  ShieldCheck,
  ArrowRight,
  Database
} from 'lucide-react';

interface GoogleSheetsSyncModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SyncLog {
  id: string;
  timestamp: string;
  formType: string;
  customerName: string;
  phone: string;
  code?: string;
  status: 'success' | 'failed' | 'skipped';
  message?: string;
}

interface SheetConfig {
  scriptUrl: string;
  autoSyncEnabled: boolean;
  lastSyncAt: string | null;
  totalSyncedCount: number;
  syncLogs: SyncLog[];
  isConfigured: boolean;
}

export const GoogleSheetsSyncModal: React.FC<GoogleSheetsSyncModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'config' | 'code' | 'logs'>('config');
  const [config, setConfig] = useState<SheetConfig>({
    scriptUrl: '',
    autoSyncEnabled: true,
    lastSyncAt: null,
    totalSyncedCount: 0,
    syncLogs: [],
    isConfigured: false,
  });

  const [inputUrl, setInputUrl] = useState('');
  const [autoSync, setAutoSync] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [testSuccess, setTestSuccess] = useState<string | null>(null);
  const [testError, setTestError] = useState<string | null>(null);
  const [saveSuccessNotice, setSaveSuccessNotice] = useState<string | null>(null);

  // Custom Test Form Fields
  const [testName, setTestName] = useState('Nguyễn Văn An (Khách trải nghiệm)');
  const [testPhone, setTestPhone] = useState('0912345678');

  // Script code
  const [scriptCode, setScriptCode] = useState<string>('');
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    if (isOpen) {
      fetchConfig();
      fetchScriptCode();
      setTestSuccess(null);
      setTestError(null);
      setSaveSuccessNotice(null);
    }
  }, [isOpen]);

  const fetchConfig = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/google-sheets/config');
      const data = await res.json();
      setConfig(data);
      setInputUrl(data.scriptUrl || '');
      setAutoSync(data.autoSyncEnabled ?? true);
    } catch (err) {
      console.error('Error fetching sheet config:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchScriptCode = async () => {
    try {
      const res = await fetch('/api/google-sheets/script-code');
      const data = await res.json();
      if (data.code) {
        setScriptCode(data.code);
      }
    } catch (err) {
      console.error('Error fetching script template:', err);
    }
  };

  const handleSaveConfig = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsSaving(true);
    setSaveSuccessNotice(null);
    setTestError(null);

    try {
      const res = await fetch('/api/google-sheets/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scriptUrl: inputUrl,
          autoSyncEnabled: autoSync,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccessNotice('Đã lưu cấu hình kết nối Google Sheet thành công!');
        fetchConfig();
        setTimeout(() => setSaveSuccessNotice(null), 3000);
      } else {
        alert('Có lỗi khi lưu cấu hình');
      }
    } catch (err) {
      alert('Không thể kết nối đến máy chủ');
    } finally {
      setIsSaving(false);
    }
  };

  const handleTestConnection = async () => {
    if (!inputUrl && !config.scriptUrl) {
      setTestError('Vui lòng dán đường dẫn Web App URL trước khi kiểm tra!');
      return;
    }

    setIsTesting(true);
    setTestSuccess(null);
    setTestError(null);

    try {
      const res = await fetch('/api/google-sheets/test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scriptUrl: inputUrl || config.scriptUrl,
          testName,
          testPhone,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setTestSuccess(`Gửi dữ liệu thử nghiệm thành công vào Google Sheet (${data.elapsedMs}ms)! Hãy mở bảng tính của bạn để kiểm tra.`);
        fetchConfig();
      } else {
        setTestError(data.error || 'Kiểm tra thất bại. Vui lòng kiểm tra lại quyền truy cập (Anyone) trên Apps Script.');
      }
    } catch (err: any) {
      setTestError('Không thể gửi request kiểm tra. Lỗi kết nối mạng.');
    } finally {
      setIsTesting(false);
    }
  };

  const handleCopyCode = () => {
    if (!scriptCode) return;
    navigator.clipboard.writeText(scriptCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-4xl w-full shadow-2xl overflow-hidden border border-slate-200 flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-950 text-white p-6 sm:p-8 flex items-center justify-between relative border-b border-emerald-800/60">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center border border-emerald-400/30 shadow-inner">
              <FileSpreadsheet className="w-6 h-6 text-emerald-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display font-bold text-xl sm:text-2xl text-emerald-50">
                  Đồng Bộ Dữ Liệu Google Sheets & Apps Script
                </h3>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/30 text-emerald-200 border border-emerald-400/40">
                  Tự Động 100%
                </span>
              </div>
              <p className="text-xs sm:text-sm text-emerald-200/80 mt-0.5">
                Nhận tức thời thông tin Đặt Tour, Mua Trà, Liên Hệ Đầu Tư & Đánh Giá vào trang tính Google Sheet của bạn
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-emerald-800/60 text-emerald-200/80 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50/80 px-6 pt-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('config')}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-t-xl transition-all border-b-2 ${
                activeTab === 'config'
                  ? 'bg-white text-emerald-900 border-emerald-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 border-transparent hover:bg-slate-100'
              }`}
            >
              <Sliders className="w-4 h-4 text-emerald-600" />
              <span>Cấu Hình & Thử Nghiệm</span>
            </button>

            <button
              onClick={() => setActiveTab('code')}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-t-xl transition-all border-b-2 ${
                activeTab === 'code'
                  ? 'bg-white text-emerald-900 border-emerald-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 border-transparent hover:bg-slate-100'
              }`}
            >
              <Code className="w-4 h-4 text-emerald-600" />
              <span>Mã Nguồn Apps Script & Hướng Dẫn</span>
            </button>

            <button
              onClick={() => setActiveTab('logs')}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-t-xl transition-all border-b-2 ${
                activeTab === 'logs'
                  ? 'bg-white text-emerald-900 border-emerald-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 border-transparent hover:bg-slate-100'
              }`}
            >
              <Database className="w-4 h-4 text-emerald-600" />
              <span>Nhật Ký Đồng Bộ</span>
              {config.syncLogs.length > 0 && (
                <span className="ml-1 px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                  {config.syncLogs.length}
                </span>
              )}
            </button>
          </div>

          <div className="flex items-center gap-2 pb-2">
            {config.isConfigured ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs border border-emerald-200">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Đã Kết Nối Sheet</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 font-bold text-xs border border-amber-200">
                <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                <span>Chưa Cài Đặt URL</span>
              </span>
            )}
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6">
          
          {/* TAB 1: CONFIG & TESTING */}
          {activeTab === 'config' && (
            <div className="space-y-6">
              
              {/* Overview Metric Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-emerald-50/70 border border-emerald-100 rounded-2xl p-4 space-y-1">
                  <div className="text-xs font-semibold text-emerald-800 flex items-center gap-1.5">
                    <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Tổng Lượt Đã Đồng Bộ</span>
                  </div>
                  <div className="text-2xl font-bold text-emerald-950">
                    {config.totalSyncedCount} <span className="text-xs font-normal text-emerald-700">dòng dữ liệu</span>
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-1">
                  <div className="text-xs font-semibold text-slate-600 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-500" />
                    <span>Đồng Bộ Gần Nhất</span>
                  </div>
                  <div className="text-sm font-semibold text-slate-800 truncate">
                    {config.lastSyncAt || 'Chưa phát sinh'}
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-1">
                  <div className="text-xs font-semibold text-slate-600 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-slate-500" />
                    <span>Tự Động Đẩy Dữ Liệu</span>
                  </div>
                  <div className="flex items-center gap-2 pt-0.5">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${autoSync ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                      {autoSync ? 'Đang Bật' : 'Đang Tắt'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Form Input URL */}
              <form onSubmit={handleSaveConfig} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-sm">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs sm:text-sm font-bold text-slate-800 flex items-center gap-2">
                      <span>Đường dẫn Web App URL từ Google Apps Script</span>
                      <span className="text-rose-500">*</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setActiveTab('code')}
                      className="text-xs text-emerald-700 hover:text-emerald-800 font-semibold inline-flex items-center gap-1"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      <span>Lấy URL này ở đâu?</span>
                    </button>
                  </div>
                  <input
                    type="url"
                    placeholder="https://script.google.com/macros/s/AKfycbx.../exec"
                    value={inputUrl}
                    onChange={(e) => setInputUrl(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-mono focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all placeholder:font-sans placeholder:text-slate-400"
                  />
                  <p className="text-[11px] text-slate-500 mt-1">
                    Định dạng hợp lệ bắt đầu bằng <code className="text-emerald-700 bg-emerald-50 px-1 py-0.5 rounded">https://script.google.com/macros/s/.../exec</code>
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-slate-100">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={autoSync}
                      onChange={(e) => setAutoSync(e.target.checked)}
                      className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 border-slate-300"
                    />
                    <span className="text-xs sm:text-sm text-slate-700 font-medium">
                      Tự động chuyển tiếp toàn bộ Đặt Tour, Mua Trà, Liên Hệ Đầu Tư vào Google Sheet
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={isSaving}
                    className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50 shrink-0"
                  >
                    {isSaving ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Đang lưu...</span>
                      </>
                    ) : (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Lưu Cấu Hình</span>
                      </>
                    )}
                  </button>
                </div>

                {saveSuccessNotice && (
                  <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{saveSuccessNotice}</span>
                  </div>
                )}
              </form>

              {/* Test Connection Card */}
              <div className="bg-gradient-to-br from-slate-50 to-emerald-50/40 border border-emerald-200/80 rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-sm sm:text-base text-slate-900 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-500" />
                      <span>Thử Nghiệm Gửi 1 Dòng Mẫu Vào Google Sheet</span>
                    </h4>
                    <p className="text-xs text-slate-600">
                      Gửi ngay một dòng bản ghi thử nghiệm để xác nhận Google Sheet nhận dữ liệu thành công
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Tên khách mẫu:</label>
                    <input
                      type="text"
                      value={testName}
                      onChange={(e) => setTestName(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white focus:ring-1 focus:ring-emerald-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Số điện thoại mẫu:</label>
                    <input
                      type="text"
                      value={testPhone}
                      onChange={(e) => setTestPhone(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white focus:ring-1 focus:ring-emerald-500 outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleTestConnection}
                    disabled={isTesting || (!inputUrl && !config.scriptUrl)}
                    className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-amber-950 font-bold text-xs sm:text-sm transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isTesting ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Đang gửi kiểm tra đến Google Sheet...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Gửi Thử Nghiệm Ngay</span>
                      </>
                    )}
                  </button>

                  <span className="text-[11px] text-slate-500 italic">
                    Dòng kiểm tra sẽ ghi chú mã &quot;TEST-XXXXXX&quot; vào cột Mã đơn / Tour
                  </span>
                </div>

                {testSuccess && (
                  <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-xl text-emerald-900 text-xs font-medium space-y-1">
                    <div className="font-bold flex items-center gap-1.5 text-emerald-800">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Kết Nối Thành Công Tuyệt Đối!</span>
                    </div>
                    <p>{testSuccess}</p>
                  </div>
                )}

                {testError && (
                  <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-900 text-xs font-medium space-y-1">
                    <div className="font-bold flex items-center gap-1.5 text-rose-800">
                      <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                      <span>Kiểm Tra Thất Bại:</span>
                    </div>
                    <p>{testError}</p>
                    <p className="text-[11px] text-rose-700 pt-1">
                      💡 Mẹo: Khi Deploy trên Apps Script, bạn nhớ chọn <b>Who has access: Anyone</b> (Bất kỳ ai) để Web có quyền gửi dữ liệu.
                    </p>
                  </div>
                )}
              </div>

            </div>
          )}

          {/* TAB 2: APPS SCRIPT CODE & GUIDE */}
          {activeTab === 'code' && (
            <div className="space-y-6">
              
              {/* Step-by-step visual cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <div className="w-6 h-6 rounded-lg bg-emerald-800 text-white font-bold text-xs flex items-center justify-center">1</div>
                  <h5 className="font-bold text-xs text-slate-900">Tạo Google Sheet</h5>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    Tạo bảng tính mới tại sheets.google.com (ví dụ: &quot;Khách Hàng Đường Hoa&quot;).
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <div className="w-6 h-6 rounded-lg bg-emerald-800 text-white font-bold text-xs flex items-center justify-center">2</div>
                  <h5 className="font-bold text-xs text-slate-900">Mở Apps Script</h5>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    Chọn <b>Tiện ích mở rộng</b> (Extensions) $\rightarrow$ <b>Apps Script</b>.
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <div className="w-6 h-6 rounded-lg bg-emerald-800 text-white font-bold text-xs flex items-center justify-center">3</div>
                  <h5 className="font-bold text-xs text-slate-900">Dán Mã Nguồn</h5>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    Dán toàn bộ đoạn mã bên dưới vào tệp Code.gs và nhấn <b>Lưu (Ctrl + S)</b>.
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 space-y-1.5">
                  <div className="w-6 h-6 rounded-lg bg-amber-600 text-white font-bold text-xs flex items-center justify-center">4</div>
                  <h5 className="font-bold text-xs text-amber-950">Triển Khai Web App</h5>
                  <p className="text-[11px] text-amber-800 leading-relaxed">
                    Deploy $\rightarrow$ Web App $\rightarrow$ Execute as: <b>Me</b>, Who has access: <b>Anyone</b>.
                  </p>
                </div>
              </div>

              {/* Code viewer with Copy button */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Code className="w-4 h-4 text-emerald-700" />
                    <span className="text-xs sm:text-sm font-bold text-slate-900">
                      Mã Nguồn Google Apps Script (Code.gs)
                    </span>
                  </div>
                  <button
                    onClick={handleCopyCode}
                    className="px-3.5 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs transition-all shadow-sm flex items-center gap-1.5"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Đã Sao Chép!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Sao Chép Mã Apps Script</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="relative bg-slate-900 rounded-2xl p-4 overflow-hidden border border-slate-800">
                  <pre className="text-xs font-mono text-emerald-300/90 overflow-x-auto max-h-72 leading-relaxed selection:bg-emerald-700">
                    <code>{scriptCode || '// Đang tải mã nguồn Apps Script...'}</code>
                  </pre>
                </div>
              </div>

              {/* Sheet Columns Guide */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2">
                <h5 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Cấu Trúc 10 Cột Tự Động Được Tạo Trên Google Sheet:
                </h5>
                <div className="flex flex-wrap gap-1.5 text-xs font-mono">
                  {[
                    '1. Thời Gian Gửi',
                    '2. Loại Dữ Liệu',
                    '3. Mã Đơn / Tour',
                    '4. Họ và Tên Khách',
                    '5. Số Điện Thoại',
                    '6. Email',
                    '7. Dịch Vụ / Sản Phẩm',
                    '8. Tổng Tiền',
                    '9. Ghi Chú / Địa Chỉ',
                    '10. Trạng Thái',
                  ].map((col, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 font-sans text-xs">
                      {col}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 3: SYNC LOGS */}
          {activeTab === 'logs' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-sm sm:text-base text-slate-900">
                    Nhật Ký Dữ Liệu Gần Đây
                  </h4>
                  <p className="text-xs text-slate-500">
                    Theo dõi lịch sử các bản ghi đã được đẩy sang Google Sheets
                  </p>
                </div>
                <button
                  onClick={fetchConfig}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-xs font-semibold text-slate-700 flex items-center gap-1.5 transition-colors"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                  <span>Làm mới</span>
                </button>
              </div>

              {config.syncLogs.length === 0 ? (
                <div className="text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-200 text-slate-500 space-y-2">
                  <FileSpreadsheet className="w-10 h-10 mx-auto text-slate-400 opacity-60" />
                  <p className="text-xs sm:text-sm font-medium">Chưa có bản ghi nào được gửi đi.</p>
                  <p className="text-xs text-slate-400">
                    Hãy bấm &quot;Gửi Thử Nghiệm Ngay&quot; ở tab Cấu hình hoặc thử Đặt Tour / Mua Trà trên website!
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto border border-slate-200 rounded-2xl">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100/80 text-slate-700 font-semibold border-b border-slate-200">
                      <tr>
                        <th className="p-3">Thời Gian</th>
                        <th className="p-3">Loại Form</th>
                        <th className="p-3">Khách Hàng</th>
                        <th className="p-3">Số Điện Thoại</th>
                        <th className="p-3">Mã Đơn / Tour</th>
                        <th className="p-3 text-right">Trạng Thái</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {config.syncLogs.map((log) => (
                        <tr key={log.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="p-3 text-slate-500 font-mono whitespace-nowrap">{log.timestamp}</td>
                          <td className="p-3 font-semibold text-emerald-950">{log.formType}</td>
                          <td className="p-3 text-slate-800 font-medium">{log.customerName}</td>
                          <td className="p-3 font-mono text-slate-600">{log.phone}</td>
                          <td className="p-3 font-mono text-xs text-emerald-700 font-bold">{log.code || '---'}</td>
                          <td className="p-3 text-right">
                            {log.status === 'success' && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                                <Check className="w-3 h-3" /> Thành công
                              </span>
                            )}
                            {log.status === 'failed' && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 font-bold text-[10px]" title={log.message}>
                                <AlertCircle className="w-3 h-3" /> Thất bại
                              </span>
                            )}
                            {log.status === 'skipped' && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-bold text-[10px]" title={log.message}>
                                Bỏ qua (Chưa URL)
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="bg-slate-50 border-t border-slate-200 p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-600">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Hệ thống chuyển tiếp tự động thời gian thực của Xã Đường Hoa</span>
          </div>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold transition-colors w-full sm:w-auto"
          >
            Đóng
          </button>
        </div>

      </div>
    </div>
  );
};
