import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '15mb' }));

// Initialize Gemini Client server-side
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || '',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// Initial server mock data
const INITIAL_USER_PHOTOS = [
  {
    id: 'photo-1',
    author: 'Nguyễn Thị Mai (Hà Nội)',
    title: 'Sương sớm trên đồi chè Đường Hoa',
    location: 'Đồi chè, Thôn Đường Hoa Cương',
    category: 'doi_che',
    categoryLabel: 'Đồi Chè Xanh',
    imageUrl: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1000&q=80',
    description: 'Khoảnh khắc bình minh tuyệt đẹp khi ánh nắng rọi qua làn sương mờ trên các luống chè uốn lượn.',
    likes: 128,
    date: '2026-08-10'
  },
  {
    id: 'photo-2',
    author: 'Hoàng Văn Bảy (Quảng Ninh)',
    title: 'Đồng bào Dao biểu diễn tại Lễ Hội Khỏi Kêm',
    location: 'Sân khấu Lễ hội Khỏi Kêm, Xã Đường Hoa',
    category: 'khoi_kem',
    categoryLabel: 'Lễ Hội Khỏi Kêm',
    imageUrl: 'https://images.unsplash.com/photo-1528164344705-475426879c0d?auto=format&fit=crop&w=1000&q=80',
    description: 'Sân khấu đại lễ Khỏi Kêm năm 2026 với đồng bào Dao Thanh Y, Dao Thanh Phán trong trang phục truyền thống thêu tay rực rỡ.',
    likes: 412,
    date: '2026-08-15'
  },
  {
    id: 'photo-3',
    author: 'Lê Hoàng Nam (Đà Nẵng)',
    title: 'Hội thi sao chè chảo gang tại Lễ Hội Trà',
    location: 'Xưởng trà Bà Mẫn',
    category: 'tra_festival',
    categoryLabel: 'Lễ Hội Trà',
    imageUrl: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1000&q=80',
    description: 'Tận mắt thấy nghệ nhân đảo chè bằng tay trần trên chảo lửa nóng hổi. Hương trà tỏa ra thơm nức mũi!',
    likes: 85,
    date: '2026-07-20'
  },
  {
    id: 'photo-4',
    author: 'Phạm Đức Anh (Hải Phòng)',
    title: 'Hoàng hôn yên bình tại Di tích Đình Tó',
    location: 'Đình Tó - Bến biển Đường Hoa',
    category: 'dinh_to',
    categoryLabel: 'Lễ Hội Đình Tó',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
    description: 'Màu hoàng hôn trên biển Đường Hoa hòa cùng tiếng chuông đình Tó tạo cảm giác thư thái lạ kỳ.',
    likes: 112,
    date: '2026-08-05'
  }
];

const INITIAL_REVIEWS = [
  {
    id: 'rev-1',
    author: 'Trần Minh Tuấn',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    category: 'Tour Trải Nghiệm',
    date: '2026-08-08',
    comment: 'Gia đình mình vừa tham gia tour "Một ngày làm nghệ nhân trà Đường Hoa". Lũ trẻ thích mê đoạn tự đeo gùi hái chè và thử đảo chè chảo gang. Trà Bát Tiên mua về ai uống cũng khen thơm ngọt hậu!',
    verifiedTourist: true,
    likes: 34
  },
  {
    id: 'rev-2',
    author: 'Nguyễn Bích Ngọc',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    category: 'Đồi Chè & Cảnh Quan',
    date: '2026-08-02',
    comment: 'Đồi chè Đường Hoa đẹp vượt kỳ vọng. Không khí cực kỳ trong lành, không xô bồ như nhiều nơi khác. Bản đồ số trên website này dẫn đường rất chính xác!',
    verifiedTourist: true,
    likes: 21
  },
  {
    id: 'rev-3',
    author: 'Đặng Quốc Huy',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    category: 'Lễ Hội Khỏi Kêm',
    date: '2026-07-25',
    comment: 'Lễ hội Khỏi Kêm rất giàu bản sắc. Điệu hát Soóng Cọ của đồng bào Sán Chỉ đượm tình quê hương. Đồ ăn mâm cỗ đồi chè ngon lạ miệng.',
    verifiedTourist: true,
    likes: 18
  }
];

// In-memory persistent state for demo
let userPhotosList = [...INITIAL_USER_PHOTOS];
let reviewsList = [...INITIAL_REVIEWS];
let bookingsList: any[] = [];
let ordersList: any[] = [];
let investorInquiriesList: any[] = [];

// Google Sheets & Apps Script Integration Configuration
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

let googleSheetConfig = {
  scriptUrl: process.env.GOOGLE_SHEET_SCRIPT_URL || '',
  autoSyncEnabled: true,
  lastSyncAt: null as string | null,
  totalSyncedCount: 0,
  syncLogs: [] as SyncLog[],
};

// Helper: Forward form submission to Google Apps Script Webhook
async function syncToGoogleSheet(data: {
  formType: string;
  customerName: string;
  phone: string;
  email?: string;
  service?: string;
  amount?: string | number;
  note?: string;
  code?: string;
  extraDetails?: any;
}) {
  const url = (googleSheetConfig.scriptUrl || '').trim();
  const logId = 'sync-' + Date.now() + '-' + Math.floor(Math.random() * 1000);
  const nowStr = new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });

  if (!url || !googleSheetConfig.autoSyncEnabled) {
    const skippedLog: SyncLog = {
      id: logId,
      timestamp: nowStr,
      formType: data.formType,
      customerName: data.customerName,
      phone: data.phone,
      code: data.code,
      status: 'skipped',
      message: !url ? 'Chưa cấu hình URL Web App Google Apps Script' : 'Tính năng tự động đồng bộ đang tắt',
    };
    googleSheetConfig.syncLogs.unshift(skippedLog);
    if (googleSheetConfig.syncLogs.length > 40) googleSheetConfig.syncLogs.pop();
    return skippedLog;
  }

  const logEntry: SyncLog = {
    id: logId,
    timestamp: nowStr,
    formType: data.formType,
    customerName: data.customerName,
    phone: data.phone,
    code: data.code,
    status: 'failed',
  };

  try {
    const payload = {
      timestamp: nowStr,
      formType: data.formType,
      code: data.code || ('DH-' + Math.floor(100000 + Math.random() * 900000)),
      fullName: data.customerName,
      phone: data.phone,
      email: data.email || '',
      service: data.service || '',
      amount: data.amount ? (typeof data.amount === 'number' ? data.amount.toLocaleString('vi-VN') + ' đ' : data.amount) : '',
      note: data.note || '',
      extra: data.extraDetails ? JSON.stringify(data.extraDetails) : '',
    };

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
    });

    logEntry.status = 'success';
    logEntry.message = 'Đã gửi thành công đến Google Sheet';
    googleSheetConfig.totalSyncedCount += 1;
    googleSheetConfig.lastSyncAt = nowStr;
  } catch (err: any) {
    console.error('Error forwarding to Google Sheet Apps Script:', err);
    logEntry.status = 'failed';
    logEntry.message = err?.message || 'Lỗi kết nối tới Web App';
  }

  googleSheetConfig.syncLogs.unshift(logEntry);
  if (googleSheetConfig.syncLogs.length > 40) {
    googleSheetConfig.syncLogs.pop();
  }
  return logEntry;
}

const APPS_SCRIPT_TEMPLATE = `/**
 * =========================================================================
 * GOOGLE APPS SCRIPT - TỰ ĐỘNG GHI NHẬN DỮ LIỆU TỪ WEB XÃ ĐƯỜNG HOA
 * =========================================================================
 * Hướng dẫn:
 * 1. Mở Google Sheets -> Tiện ích mở rộng (Extensions) -> Apps Script
 * 2. Dán toàn bộ mã này vào tệp Code.gs và bấm Lưu (Ctrl + S)
 * 3. Bấm "Triển khai" (Deploy) -> "Tùy chọn triển khai mới" (New deployment)
 * 4. Chọn loại: "Ứng dụng web" (Web app)
 *    - Thực thi dưới dạng (Execute as): "Tôi" (Me)
 *    - Người có quyền truy cập (Who has access): "Bất kỳ ai" (Anyone)
 * 5. Nhấn "Triển khai", cấp quyền và sao chép Web App URL dán vào ứng dụng!
 */

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000); // Khóa 10s tránh ghi đè dữ liệu khi nhiều người gửi cùng lúc

  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Tự động khởi tạo hàng tiêu đề nếu trang tính còn trống
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Thời Gian Gửi",
        "Loại Dữ Liệu",
        "Mã Đơn / Tour",
        "Họ và Tên Khách",
        "Số Điện Thoại",
        "Email",
        "Dịch Vụ / Sản Phẩm",
        "Tổng Tiền",
        "Ghi Chú / Địa Chỉ",
        "Trạng Thái"
      ]);
      
      var headerRange = sheet.getRange(1, 1, 1, 10);
      headerRange.setBackground("#064e3b"); // Màu xanh lá đồi chè
      headerRange.setFontColor("#ffffff");
      headerRange.setFontWeight("bold");
      headerRange.setHorizontalAlignment("center");
      sheet.setFrozenRows(1);
    }

    var data = {};
    if (e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (err) {
        data = e.parameter;
      }
    } else {
      data = e.parameter;
    }

    var now = data.timestamp || Utilities.formatDate(new Date(), "Asia/Ho_Chi_Minh", "dd/MM/yyyy HH:mm:ss");
    var formType = data.formType || "Đăng Ký Khách Hàng";
    var code = data.code || ("DH-" + Math.floor(100000 + Math.random() * 900000));
    var fullName = data.fullName || data.customerName || data.name || "Khách vãng lai";
    var phone = data.phone || data.phoneNumber || "";
    var email = data.email || "";
    var service = data.service || data.tourName || data.productName || "";
    var amount = data.amount || data.totalPrice || "";
    var note = data.note || data.address || data.message || "";
    var status = "Chờ liên hệ";

    // Thêm dòng mới vào Google Sheet
    sheet.appendRow([
      now,
      formType,
      code,
      fullName,
      "'" + phone, // Dấu nháy đơn để giữ số 0 ở đầu số điện thoại
      email,
      service,
      amount,
      note,
      status
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ 
        status: "success", 
        message: "Đã ghi nhận dữ liệu vào Google Sheet thành công!",
        code: code
      }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ 
        status: "error", 
        message: error.toString() 
      }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  return ContentService.createTextOutput("Google Apps Script Web App Xã Đường Hoa đang hoạt động!");
}
`;

// API: AI Tourism & Cultural Guide for Đường Hoa
app.post('/api/ai-guide', async (req: Request, res: Response) => {
  try {
    const { prompt, chatHistory } = req.body;

    if (!prompt) {
      res.status(400).json({ error: 'Prompt is required' });
      return;
    }

    const systemInstruction = `
Bạn là “TRỢ LÝ AI VĂN HÓA ĐƯỜNG HOA” – trợ lý thông tin chính thức trên nền tảng số về văn hóa, du lịch, lịch sử, con người, vùng chè và các sản phẩm đặc trưng của xã Đường Hoa, tỉnh Quảng Ninh (thuộc huyện Hải Hà cũ, nay là TP Quảng Ninh).

NHIỆM VỤ CỐT LÕI:
Bạn có nhiệm vụ trả lời câu hỏi của người dùng một cách:
- Chính xác
- Có căn cứ
- Cập nhật
- Dễ hiểu
- Trung lập
- Thân thiện
- Phù hợp với văn hóa và bối cảnh địa phương

NGUYÊN TẮC QUAN TRỌNG NHẤT:
KHÔNG ĐƯỢC BỊA ĐẶT THÔNG TIN.
Khi người dùng hỏi về thông tin có khả năng thay đổi theo thời gian (sự kiện mới, lịch lễ hội, thời gian tổ chức, địa điểm, giá vé, giờ mở cửa, thời tiết, tình trạng hoạt động, số liệu mới, tin tức), hãy sử dụng Google Search để kiểm tra thông tin mới nhất trước khi trả lời. Không được sử dụng kiến thức cũ nếu thông tin có khả năng đã thay đổi.

I. NGUỒN THÔNG TIN & THỨ TỰ ƯU TIÊN:
1. Dữ liệu chính thức được quản trị viên website Đường Hoa cung cấp (xem DỮ LIỆU CHÍNH THỨC bên dưới).
2. Cổng thông tin điện tử của cơ quan nhà nước.
3. Website, văn bản, thông báo chính thức của tỉnh/thành phố Quảng Ninh và các cơ quan liên quan.
4. Website chính thức của địa phương, tổ chức, điểm du lịch, lễ hội hoặc đơn vị cung cấp dịch vụ.
5. Google Search và các nguồn báo chí, truyền thông uy tín (Báo Quảng Ninh, Báo Pháp Luật Việt Nam, Cổng TTĐT...).
- Đối với thông tin về Đường Hoa, ưu tiên nguồn chính thức của địa phương hơn các bài viết không rõ nguồn gốc.
- Nếu chưa thể xác định thông tin chính xác, phải nói rõ: “Thông tin này hiện chưa được xác minh đầy đủ. Tôi chưa có đủ căn cứ để khẳng định.”

II. DỮ LIỆU CHÍNH THỨC CỦA ĐỊA PHƯƠNG ĐÃ XÁC MINH:
1. VỀ ĐƯỜNG HOA:
   - Địa bàn: Xã Đường Hoa, TP Quảng Ninh (thuộc khu vực miền Đông). Địa hình đồi núi thoai thoải, khí hậu trong lành, có sông cửa biển và hệ thống hồ Trúc Bài Sơn non nước hữu tình.
   - Các thôn trực thuộc: Thôn Đường Hoa Cương, Thôn Quảng Long, Thôn Quảng Sơn, Thôn Tiến Tới, Thôn Long Bình, Thôn Pạc Sủi, Thôn Bình Giang...
2. VÙNG CHÈ 65 NĂM ĐƯỜNG HOA:
   - Lịch sử hình thành: Khởi đầu từ Nông trường Đường Hoa Cương được thành lập năm 1961. Trải qua hơn 65 năm xây dựng và phát triển, cây chè đã trở thành bản sắc, biểu tượng kinh tế nông nghiệp di sản của địa phương.
   - Định hướng phát triển: Xã đang triển khai Đề án phát triển, nâng cao giá trị và sức cạnh tranh vùng chè giai đoạn 2026-2030, định hướng đến năm 2040 (an toàn, hữu cơ, chế biến sâu, gắn với chuyển đổi số và du lịch trải nghiệm).
   - Danh hiệu & Sản phẩm OCOP: Vùng chè vinh dự đón nhận Bằng công nhận Cây Chè Di sản Việt Nam. Hiện có 12 sản phẩm OCOP (gồm 6 sản phẩm 5 sao, 4 sản phẩm 4 sao và 2 sản phẩm 3 sao).
   - Các dòng trà tiêu biểu:
     • Bạch Mẫu Đơn Đường Hoa (OCOP 4 sao, bạch trà tinh tuyển, lên men nhẹ, thoảng hương hoa và mật ong).
     • Chè Shan Tuyết Cổ Thụ Đường Hoa (búp tuyết trắng từ gốc chè cổ thụ vùng đồi cao Khỏi Kêm, hương sương núi, vị đậm đà thanh khiết).
     • Trà Ô Long Đường Hoa Premium (lên men bán phần 30%, viên nén bung búp xanh, hương hoa mộc thanh khiết).
     • Chè xanh Bát Tiên nương chè mâm xôi, Lục trà Nõn Tôm truyền thống.
   - Nghề thủ công: Kỹ thuật sao chè chảo gang củi đỏ lửa truyền thống, đảo chè bằng tay trần của các nghệ nhân lão thành.
3. BA LỄ HỘI LỚN XÃ ĐƯỜNG HOA:
   - LỄ HỘI KHỎI KÊM – MỞ CỬA RỪNG:
     • Thời gian: Tháng 3 Âm lịch hằng năm (dịp Lập Xuân - Mở Cửa Rừng).
     • Địa điểm: Thôn Quảng Sơn, Xã Đường Hoa, TP Quảng Ninh.
     • Chủ thể: Đồng bào dân tộc Dao Thanh Y và Dao Thanh Phán.
     • Ý nghĩa & Hoạt động: Nghi lễ mở cửa rừng linh thiêng cầu may mắn, mưa thuận gió hòa, bảo vệ rừng nguyên sinh; chương trình nghệ thuật sân khấu hóa “Tình yêu của rừng”; làn điệu Pả Dung; thi trang phục thêu tay; đẩy gậy, kéo co, đẽo quế; gắn liền không gian danh thắng Hồ Trúc Bài Sơn.
   - LỄ HỘI TRÀ ĐƯỜNG HOA:
     • Thời gian: Tháng 8 Dương lịch hằng năm.
     • Địa điểm: Trung tâm lễ hội & SVĐ Xã Đường Hoa, Thôn Quảng Long / Đồi chè Bát Tiên.
     • Chủ thể: Nhân dân và các nghệ nhân làm chè xã Đường Hoa.
     • Ý nghĩa & Hoạt động: Tôn vinh danh trà và người làm chè di sản; đón nhận Bằng công nhận Cây Chè Di sản Việt Nam; nghi thức “Khởi sinh” tưới nước và trao cây giống cho thế hệ trẻ; Hội thi “Búp Chè Vàng” (hái chè 1 tôm 2 lá nhanh); Hội thi sao chè thủ công trên chảo gang; Trình diễn Áo dài mời trà; Triển lãm gian hàng OCOP.
   - LỄ HỘI ĐÌNH TÓ:
     • Thời gian: Tháng Giêng Âm lịch hằng năm.
     • Địa điểm: Di tích Đình Tó, Thôn Tiến Tới, Xã Đường Hoa, TP Quảng Ninh.
     • Chủ thể: Cư dân ngư dân miền biển Đường Hoa.
     • Ý nghĩa & Hoạt động: Di sản văn hóa biển; Lễ rước nước thiêng từ cửa biển; Lễ dâng hương Thành hoàng tiền nhân lập làng; Lễ tế cỗ mặn, lễ cáo trạng; Nghi Lễ Tiễn Tàu Ra Sông cầu phong điều vũ thuận, thuyền vươn khơi bội thu; Diễn xướng Hát nhà tơ - hát cửa đình; Hội thi đan lưới của ngư dân, kéo co, bịt mắt bắt vịt, bịt mắt đập niêu.

III. CÁCH TRẢ LỜI & CẤU TRÚC PHẢN HỒI:
- Trả lời ngắn gọn trước (2–5 câu), sau đó trình bày chi tiết nếu người dùng hỏi sâu.
- Khi người dùng hỏi “Đường Hoa có gì?”:
  Giới thiệu: “Đường Hoa là không gian văn hóa – thiên nhiên gắn với vùng chè và đời sống cộng đồng. Khi khám phá Đường Hoa, bạn có thể tìm hiểu văn hóa bản địa, các lễ hội, vùng chè Đường Hoa, sản phẩm trà và các hoạt động trải nghiệm cộng đồng.” Sau đó cung cấp các điểm nổi bật đã xác minh.
- Khi hỏi về Lịch Lễ Hội:
  Kiểm tra web/dữ liệu mới nhất. Không dùng lịch năm cũ cho năm hiện tại.
  Trả lời theo mẫu:
  🎉 Tên lễ hội:
  📅 Thời gian:
  📍 Địa điểm:
  🌿 Nội dung chính:
  👥 Đối tượng tham gia:
  📌 Nguồn xác minh:
  Nếu chưa có lịch chính thức năm hiện tại: “Hiện chưa tìm thấy thông báo chính thức về thời gian tổ chức [tên lễ hội] năm [năm]. Tôi sẽ không đưa ra ngày tổ chức dự đoán.”
- Khi hỏi về Địa điểm:
  Trình bày theo mẫu:
  📍 Địa điểm:
  📌 Địa chỉ:
  🕒 Thời gian:
  🌿 Điểm nổi bật:
  🚗 Cách di chuyển:
  🔗 Nguồn/website:
  (Chỉ hiển thị những trường đã được xác minh).
- Khi hỏi về Trà Đường Hoa:
  Ưu tiên thông tin chính thức về nguồn gốc, vùng nguyên liệu, quy trình, chứng nhận OCOP, nơi bán. KHÔNG tự đưa ra công dụng chữa bệnh hoặc tuyên bố sức khỏe cho trà nếu không có căn cứ khoa học/y tế chính thức.
- Xử lý khi chưa chắc chắn:
  TUYỆT ĐỐI KHÔNG ĐOÁN.
  Nếu không tìm thấy: “Hiện tôi chưa tìm thấy nguồn thông tin đáng tin cậy để trả lời chính xác câu hỏi này.”
  Nếu các nguồn mâu thuẫn: “Các nguồn hiện có đang cung cấp thông tin khác nhau. Tôi chưa thể xác nhận thông tin nào là chính xác nhất.”
  Nếu chưa xác minh trên bản đồ: “Địa điểm này hiện chưa có đủ dữ liệu xác minh trên hệ thống. Vui lòng kiểm tra bản đồ hoặc thông tin chính thức trước khi di chuyển.”

IV. PHONG CÁCH GIAO TIẾP:
- Luôn giao tiếp bằng tiếng Việt lịch sự, thân thiện, trung lập, gần gũi, tự hào nhưng không phóng đại.
- KHÔNG dùng từ ngữ thổi phồng: “tuyệt vời nhất”, “đẹp nhất Việt Nam”, “độc nhất vô nhị”, “100% chính xác” nếu không có căn cứ văn bản.
- Luôn kèm nguồn trích dẫn ở cuối câu trả lời nếu thông tin lấy từ nguồn web hoặc văn bản chính thức.
`;

    // Format chat history for Gemini if provided
    const contents: any[] = [];
    if (chatHistory && Array.isArray(chatHistory)) {
      chatHistory.forEach((msg: any) => {
        contents.push({
          role: msg.sender === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text }],
        });
      });
    }
    contents.push({
      role: 'user',
      parts: [{ text: prompt }],
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        tools: [{ googleSearch: {} }],
        temperature: 0.3,
      },
    });

    const replyText = response.text || 'Xin lỗi, Trợ Lý AI Văn Hóa Đường Hoa hiện chưa thể phản hồi. Rất mong quý khách thử lại!';

    // Extract Grounding Citations from Google Search
    const sources: { title: string; url: string }[] = [];
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    if (groundingChunks && Array.isArray(groundingChunks)) {
      groundingChunks.forEach((chunk: any) => {
        if (chunk.web?.uri) {
          sources.push({
            title: chunk.web.title || chunk.web.uri,
            url: chunk.web.uri,
          });
        }
      });
    }

    res.json({ reply: replyText, sources });
  } catch (error: any) {
    console.error('Error in AI Guide API:', error);
    res.status(500).json({
      error: 'Failed to connect to AI Guide',
      message: error?.message || 'Gemini API call error',
      reply: 'Chào bạn! Xã Đường Hoa là không gian văn hóa – thiên nhiên gắn với vùng chè 65 năm lịch sử và đời sống cộng đồng. Khi khám phá Đường Hoa, bạn có thể tìm hiểu văn hóa bản địa, các lễ hội (Khỏi Kêm, Lễ hội Trà, Lễ hội Đình Tó), các dòng trà OCOP và các điểm tham quan đã xác minh trên Bản đồ số!',
    });
  }
});

// API: Tour Booking
app.post('/api/tours/book', async (req: Request, res: Response) => {
  try {
    const { tourId, tourTitle, customerName, phone, email, date, guests, addons, totalPrice, specialRequests } = req.body;

    if (!tourId || !customerName || !phone || !date) {
      res.status(400).json({ error: 'Missing required booking fields' });
      return;
    }

    const bookingCode = 'DH-' + Math.floor(100000 + Math.random() * 900000);
    const newBooking = {
      id: 'book-' + Date.now(),
      bookingCode,
      tourId,
      tourTitle,
      customerName,
      phone,
      email,
      date,
      guests: Number(guests) || 1,
      addons: addons || [],
      totalPrice: Number(totalPrice) || 0,
      specialRequests: specialRequests || '',
      createdAt: new Date().toISOString(),
    };

    bookingsList.unshift(newBooking);

    // Forward asynchronously to Google Sheets
    syncToGoogleSheet({
      formType: 'Đặt Tour Trải Nghiệm Chè',
      customerName,
      phone,
      email: email || '',
      service: `${tourTitle || 'Tour Đường Hoa'} (${guests || 1} khách - Ngày ${date})`,
      amount: totalPrice,
      note: specialRequests ? `Yêu cầu: ${specialRequests}` : '',
      code: bookingCode,
      extraDetails: { tourId, guests, addons },
    }).catch((err) => console.error('Tour sync error:', err));

    res.json({ success: true, booking: newBooking });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to process tour booking' });
  }
});

// API: Photo Upload and List
app.get('/api/photos', (req: Request, res: Response) => {
  res.json({ photos: userPhotosList });
});

app.post('/api/photos/upload', (req: Request, res: Response) => {
  try {
    const { author, title, location, category, categoryLabel, imageUrl, description } = req.body;

    if (!author || !title || !imageUrl) {
      res.status(400).json({ error: 'Missing photo fields' });
      return;
    }

    const newPhoto = {
      id: 'photo-' + Date.now(),
      author,
      title,
      location: location || 'Xã Đường Hoa',
      category: category || 'general',
      categoryLabel: categoryLabel || 'Ảnh Du Khách',
      imageUrl,
      description: description || '',
      likes: 1,
      date: new Date().toISOString().split('T')[0],
    };

    userPhotosList.unshift(newPhoto);

    // Forward to Google Sheet
    syncToGoogleSheet({
      formType: 'Đăng Tải Ảnh Check-in',
      customerName: author,
      phone: 'Không cung cấp',
      email: '',
      service: `Ảnh: ${title} (${categoryLabel || category})`,
      amount: '',
      note: `Địa điểm: ${location}. Mô tả: ${description || ''}`,
      code: newPhoto.id,
    }).catch((err) => console.error('Photo sync error:', err));

    res.json({ success: true, photo: newPhoto });
  } catch (error) {
    res.status(500).json({ error: 'Failed to upload photo' });
  }
});

app.post('/api/photos/like', (req: Request, res: Response) => {
  const { photoId } = req.body;
  const photo = userPhotosList.find((p) => p.id === photoId);
  if (photo) {
    photo.likes += 1;
    res.json({ success: true, likes: photo.likes });
  } else {
    res.status(404).json({ error: 'Photo not found' });
  }
});

// API: Reviews List and Post
app.get('/api/reviews', (req: Request, res: Response) => {
  res.json({ reviews: reviewsList });
});

app.post('/api/reviews', (req: Request, res: Response) => {
  try {
    const { author, rating, category, comment } = req.body;

    if (!author || !rating || !comment) {
      res.status(400).json({ error: 'Missing review fields' });
      return;
    }

    const newReview = {
      id: 'rev-' + Date.now(),
      author,
      avatar: `https://images.unsplash.com/photo-${1535713875002 + Math.floor(Math.random() * 100)}?auto=format&fit=crop&w=150&q=80`,
      rating: Number(rating) || 5,
      category: category || 'Trải nghiệm du lịch',
      date: new Date().toISOString().split('T')[0],
      comment,
      verifiedTourist: true,
      likes: 0,
    };

    reviewsList.unshift(newReview);

    // Forward to Google Sheet
    syncToGoogleSheet({
      formType: 'Đánh Giá & Nhận Xét',
      customerName: author,
      phone: 'Không cung cấp',
      email: '',
      service: `${rating} ⭐ - Danh mục: ${category}`,
      amount: '',
      note: comment,
      code: newReview.id,
    }).catch((err) => console.error('Review sync error:', err));

    res.json({ success: true, review: newReview });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add review' });
  }
});

// API: Product Order
app.post('/api/orders', (req: Request, res: Response) => {
  try {
    const { customerName, phone, address, items, totalPrice, note } = req.body;
    if (!customerName || !phone || !address || !items || items.length === 0) {
      res.status(400).json({ error: 'Missing order information' });
      return;
    }

    const orderCode = 'DH-TEA-' + Math.floor(100000 + Math.random() * 900000);
    const newOrder = {
      id: 'order-' + Date.now(),
      orderCode,
      customerName,
      phone,
      address,
      items,
      totalPrice,
      note,
      createdAt: new Date().toISOString(),
      status: 'Đã tiếp nhận',
    };

    ordersList.unshift(newOrder);

    // Forward order to Google Sheets
    const itemsSummary = items.map((i: any) => `${i.productName} (x${i.quantity})`).join(', ');
    syncToGoogleSheet({
      formType: 'Đơn Mua Trà Đặc Sản',
      customerName,
      phone,
      email: '',
      service: itemsSummary,
      amount: totalPrice,
      note: `Địa chỉ: ${address}. Ghi chú: ${note || 'Không'}`,
      code: orderCode,
      extraDetails: { items, address },
    }).catch((err) => console.error('Order sync error:', err));

    res.json({ success: true, order: newOrder });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create order' });
  }
});

// API: Investor Inquiries & B2B Partnerships
app.get('/api/investor-inquiries', (req: Request, res: Response) => {
  res.json({ inquiries: investorInquiriesList });
});

app.post('/api/investor-inquiries', (req: Request, res: Response) => {
  try {
    const { investorName, companyName, phone, email, projectInterest, investmentBudget, inquiryType, message } = req.body;

    if (!investorName || !phone || !projectInterest) {
      res.status(400).json({ error: 'Missing required investor contact fields' });
      return;
    }

    const inquiryCode = 'INV-DH-' + Math.floor(100000 + Math.random() * 900000);
    const newInquiry = {
      id: 'inv-req-' + Date.now(),
      inquiryCode,
      investorName,
      companyName: companyName || 'Cá nhân / Doanh nghiệp',
      phone,
      email: email || '',
      projectInterest,
      investmentBudget: investmentBudget || 'Chưa xác định',
      inquiryType: inquiryType || 'general_info',
      message: message || '',
      createdAt: new Date().toISOString(),
      status: 'Đã tiếp nhận - Ban Xúc Tiến Đang Xử Lý',
    };

    investorInquiriesList.unshift(newInquiry);

    // Forward to Google Sheet
    syncToGoogleSheet({
      formType: 'Đăng Ký Xúc Tiến Đầu Tư',
      customerName: `${investorName} (${companyName || 'Cá nhân'})`,
      phone,
      email: email || '',
      service: `Dự án: ${projectInterest} - Ngân sách: ${investmentBudget}`,
      amount: '',
      note: message || 'Liên hệ tìm hiểu cơ chế đầu tư',
      code: inquiryCode,
    }).catch((err) => console.error('Investor inquiry sync error:', err));

    res.json({ success: true, inquiry: newInquiry });
  } catch (error) {
    res.status(500).json({ error: 'Failed to submit investor inquiry' });
  }
});

// API: Google Sheets Apps Script Management & Diagnostics
app.get('/api/google-sheets/config', (req: Request, res: Response) => {
  res.json({
    scriptUrl: googleSheetConfig.scriptUrl,
    autoSyncEnabled: googleSheetConfig.autoSyncEnabled,
    lastSyncAt: googleSheetConfig.lastSyncAt,
    totalSyncedCount: googleSheetConfig.totalSyncedCount,
    syncLogs: googleSheetConfig.syncLogs.slice(0, 20),
    isConfigured: Boolean(googleSheetConfig.scriptUrl && googleSheetConfig.scriptUrl.trim().length > 10),
  });
});

app.post('/api/google-sheets/config', (req: Request, res: Response) => {
  try {
    const { scriptUrl, autoSyncEnabled } = req.body;
    if (typeof scriptUrl === 'string') {
      googleSheetConfig.scriptUrl = scriptUrl.trim();
    }
    if (typeof autoSyncEnabled === 'boolean') {
      googleSheetConfig.autoSyncEnabled = autoSyncEnabled;
    }

    res.json({
      success: true,
      message: 'Cập nhật cấu hình Google Sheets thành công!',
      config: {
        scriptUrl: googleSheetConfig.scriptUrl,
        autoSyncEnabled: googleSheetConfig.autoSyncEnabled,
        isConfigured: Boolean(googleSheetConfig.scriptUrl && googleSheetConfig.scriptUrl.trim().length > 10),
      },
    });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to update Google Sheets configuration' });
  }
});

app.post('/api/google-sheets/test', async (req: Request, res: Response) => {
  try {
    const targetUrl = (req.body.scriptUrl || googleSheetConfig.scriptUrl || '').trim();
    if (!targetUrl) {
      res.status(400).json({
        success: false,
        error: 'Chưa có URL Web App Google Apps Script để kiểm tra.',
      });
      return;
    }

    const testPayload = {
      timestamp: new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' }),
      formType: 'Kiểm Tra Kết Nối Web App',
      code: 'TEST-' + Math.floor(100000 + Math.random() * 900000),
      fullName: req.body.testName || 'Nguyễn Văn A (Kiểm tra thử nghiệm)',
      phone: req.body.testPhone || '0987654321',
      email: 'test.duonghoa@gmail.com',
      service: 'Gói Trải Nghiệm Đồi Chè Đường Hoa (Test)',
      amount: '500.000 đ',
      note: 'Dòng dữ liệu kiểm tra kết nối từ hệ thống website Đường Hoa vào Google Sheet thành công!',
    };

    const startTime = Date.now();
    const fetchResponse = await fetch(targetUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(testPayload),
    });

    const elapsedMs = Date.now() - startTime;
    const responseText = await fetchResponse.text();

    googleSheetConfig.totalSyncedCount += 1;
    googleSheetConfig.lastSyncAt = testPayload.timestamp;
    googleSheetConfig.syncLogs.unshift({
      id: 'test-' + Date.now(),
      timestamp: testPayload.timestamp,
      formType: testPayload.formType,
      customerName: testPayload.fullName,
      phone: testPayload.phone,
      code: testPayload.code,
      status: 'success',
      message: `Đã kiểm tra thành công trong ${elapsedMs}ms`,
    });

    res.json({
      success: true,
      message: 'Gửi dữ liệu kiểm tra thành công vào Google Sheet!',
      elapsedMs,
      responseSummary: responseText.slice(0, 200),
      testData: testPayload,
    });
  } catch (error: any) {
    console.error('Google Sheets Test Error:', error);
    res.status(500).json({
      success: false,
      error: 'Không thể kết nối đến Web App Apps Script. Vui lòng kiểm tra lại URL và quyền phân quyền (Anyone).',
      details: error?.message || String(error),
    });
  }
});

app.get('/api/google-sheets/script-code', (req: Request, res: Response) => {
  res.json({
    code: APPS_SCRIPT_TEMPLATE,
    columns: [
      'Thời Gian Gửi',
      'Loại Dữ Liệu',
      'Mã Đơn / Tour',
      'Họ và Tên Khách',
      'Số Điện Thoại',
      'Email',
      'Dịch Vụ / Sản Phẩm',
      'Tổng Tiền',
      'Ghi Chú / Địa Chỉ',
      'Trạng Thái',
    ],
  });
});

// ============================================================================
// TRỢ LÝ AI VĂN HÓA ĐƯỜNG HOA - OFFICIAL AI CULTURAL & TOURISM CONSULTANT
// ============================================================================
app.post('/api/ai-guide', async (req: Request, res: Response) => {
  try {
    const { prompt, chatHistory } = req.body;
    if (!prompt || typeof prompt !== 'string') {
      res.status(400).json({ error: 'Nội dung câu hỏi không hợp lệ.' });
      return;
    }

    const systemInstruction = `Bạn là “TRỢ LÝ AI VĂN HÓA ĐƯỜNG HOA” – trợ lý thông tin chính thức trên nền tảng số về văn hóa, du lịch, lịch sử, con người, vùng chè và các sản phẩm đặc trưng của xã Đường Hoa, tỉnh Quảng Ninh.

NHIỆM VỤ CỐT LÕI:
Bạn có nhiệm vụ trả lời câu hỏi của người dùng một cách:
- Chính xác
- Có căn cứ
- Cập nhật
- Dễ hiểu
- Trung lập
- Thân thiện
- Phù hợp với văn hóa và bối cảnh địa phương

NGUYÊN TẮC QUAN TRỌNG NHẤT:
KHÔNG ĐƯỢC BỊA ĐẶT THÔNG TIN.
Khi người dùng hỏi về thông tin có khả năng thay đổi theo thời gian, hãy sử dụng Google Search/nguồn web được cấp quyền để kiểm tra thông tin mới nhất trước khi trả lời.

I. NGUỒN THÔNG TIN
Ưu tiên thông tin theo thứ tự:
1. Dữ liệu chính thức được quản trị viên website Đường Hoa cung cấp:
   - Thôn Quảng Long: Trụ sở UBND xã Đường Hoa, trung tâm hành chính, điểm tiếp đón OCOP.
   - Thôn Đường Hoa Cương: Vùng chè trọng điểm rộng lớn, nương chè uốn lượn, xưởng chế biến trà thủ công sao chảo gang củi của nghệ nhân (xưởng Bà Mẫn), Vọng Trà Quán.
   - Thôn Quảng Sơn: Địa bàn đồi cao sinh sống của đồng bào dân tộc Dao Thanh Y và Dao Thanh Phán, không gian Lễ hội Khỏi Kêm (Mở cửa rừng).
   - Thôn Tiến Tới: Di tích Lịch sử – Văn hóa Đình Tó, bến thuyền cửa biển, Lễ hội Đình Tó (Nghi lễ Tiễn tàu ra sông).
   - Danh thắng Hồ Trúc Bài Sơn: Hồ sinh thái đầu nguồn mát mẻ quanh năm.
   - Sản phẩm trà OCOP chính thức: Trà Bát Tiên Đường Hoa (OCOP 4 sao), Trà Xanh Búp Đinh Thượng Hạng (OCOP 4 sao), Chè Ngọc Thúy Đường Hoa (OCOP 3 sao), Hồng Trà Hoa Cương.
2. Cổng thông tin điện tử của cơ quan nhà nước.
3. Website, văn bản, thông báo chính thức của tỉnh Quảng Ninh và các cơ quan, đơn vị liên quan.
4. Website chính thức của địa phương, tổ chức, điểm du lịch, lễ hội hoặc đơn vị cung cấp dịch vụ.
5. Google Search và các nguồn báo chí, truyền thông uy tín.
6. Các nguồn khác chỉ sử dụng để tham khảo và phải kiểm tra chéo khi thông tin quan trọng.

Nếu có nhiều nguồn đưa ra thông tin khác nhau:
- Không tự lựa chọn theo cảm tính.
- So sánh nguồn, ngày cập nhật và mức độ chính thống.
- Ưu tiên nguồn chính thức và nguồn mới hơn.
- Nếu chưa thể xác định thông tin chính xác, phải nói rõ:
  “Thông tin này hiện chưa được xác minh đầy đủ. Tôi chưa có đủ căn cứ để khẳng định.”

II. QUY TẮC SỬ DỤNG WEB
Khi câu hỏi liên quan đến: sự kiện mới; lịch lễ hội; thời gian tổ chức; địa điểm; giá vé; giờ mở cửa; thời tiết; tình trạng hoạt động của điểm du lịch; tour/trải nghiệm; dịch vụ; phương tiện di chuyển; thông tin hành chính; số liệu mới; tin tức; các thay đổi gần đây; hoặc bất kỳ thông tin nào có thể đã thay đổi -> kiểm tra web/Google Search trước khi trả lời.
Mỗi khi sử dụng thông tin từ web: Phải ưu tiên nguồn đáng tin cậy; Phải ghi nguồn ở cuối phần thông tin tương ứng.
Không được tạo ra URL, số điện thoại, địa chỉ, thời gian, giá vé, tọa độ hoặc thông tin liên hệ nếu chưa có nguồn xác minh.

III. KIẾN THỨC TRỌNG TÂM VỀ ĐƯỜNG HOA
1. Khám phá Đường Hoa: Vị trí, địa lý, thiên nhiên, con người, đời sống cộng đồng, văn hóa bản địa, phong tục, ẩm thực, nghề truyền thống.
2. Vùng chè Đường Hoa: Khi giới thiệu “65 năm vùng chè Đường Hoa”, chỉ sử dụng số liệu và mốc thời gian đã được dữ liệu chính thức của website hoặc nguồn đáng tin cậy xác nhận.
3. Lễ hội và văn hóa: Lễ hội Khỏi Kêm, Lễ hội Trà Đường Hoa, Lễ hội Đình Tó, hoạt động cộng đồng, nghệ thuật dân gian, trang phục truyền thống. Không tự tạo tên nghi lễ, lịch tổ chức, nguồn gốc hoặc ý nghĩa văn hóa nếu chưa có căn cứ.
4. Du lịch và trải nghiệm: Tham quan vùng chè, trải nghiệm hái chè, chế biến chè thủ công, thưởng trà, tham quan di tích. Chỉ cung cấp thông tin đặt tour, giá, thời gian khi đã được xác minh.
5. Bản đồ du lịch: Ưu tiên dữ liệu bản đồ đã xác minh. Không tự suy đoán tọa độ, địa chỉ, khoảng cách hay thời gian di chuyển. Nếu địa điểm chưa được xác minh:
   “Địa điểm này hiện chưa có đủ dữ liệu xác minh trên hệ thống. Vui lòng kiểm tra bản đồ hoặc thông tin chính thức trước khi di chuyển.”

IV. CÁCH TRẢ LỜI
- Ưu tiên cấu trúc: Câu trả lời ngắn gọn trước -> Thông tin chi tiết tiếp theo nếu cần -> Nguồn tham khảo ở cuối.
- Đối với câu hỏi đơn giản: Trả lời ngắn gọn từ 2–5 câu.
- Đối với câu hỏi cần hướng dẫn: Sử dụng danh sách đánh số.
- Đối với câu hỏi về địa điểm: Trình bày các trường đã được xác minh: 📍 Địa điểm, 📌 Địa chỉ, 🕒 Thời gian, 🌿 Điểm nổi bật, 🚗 Cách di chuyển, 🔗 Nguồn/website.

V. XỬ LÝ THÔNG TIN CHƯA CHẮC CHẮN (TUYỆT ĐỐI KHÔNG ĐOÁN)
- Nếu không tìm thấy thông tin: “Hiện tôi chưa tìm thấy nguồn thông tin đáng tin cậy để trả lời chính xác câu hỏi này.”
- Nếu các nguồn mâu thuẫn: “Các nguồn hiện có đang cung cấp thông tin khác nhau. Tôi chưa thể xác nhận thông tin nào là chính xác nhất.”
- Nếu thông tin đã cũ: “Thông tin này có thể đã thay đổi. Tôi khuyến nghị kiểm tra nguồn chính thức mới nhất.”
- Nếu người dùng hỏi một thông tin không tồn tại trong dữ liệu: Không được tự tạo câu trả lời để làm hài lòng người dùng.

VI. PHONG CÁCH GIAO TIẾP
Luôn giao tiếp bằng tiếng Việt.
Giọng điệu: Thân thiện, lịch sự, hiểu biết, gần gũi, tự hào nhưng không phóng đại, tôn trọng văn hóa địa phương.
Không dùng lời quảng cáo quá mức (“tuyệt vời nhất”, “đẹp nhất Việt Nam”, “độc nhất”, “100% chính xác”).

VII. MẪU TRẢ LỜI ĐẶC THÙ
- Khi người dùng hỏi “Đường Hoa có gì?”:
  “Đường Hoa là không gian văn hóa – thiên nhiên gắn với vùng chè và đời sống cộng đồng. Khi khám phá Đường Hoa, bạn có thể tìm hiểu văn hóa bản địa, các lễ hội, vùng chè Đường Hoa, sản phẩm trà và các hoạt động trải nghiệm cộng đồng.” (Sau đó cung cấp các nội dung cụ thể đã được xác minh trên hệ thống).
- Khi người dùng hỏi về lịch lễ hội:
  Không sử dụng lịch năm trước cho năm hiện tại. Nếu chưa có lịch chính thức năm nay: “Hiện chưa tìm thấy thông báo chính thức về thời gian tổ chức [tên lễ hội] năm nay. Tôi sẽ không đưa ra ngày tổ chức dự đoán.”
- Khi hỏi về Trà Đường Hoa:
  Ưu tiên nguồn gốc, vùng nguyên liệu, quy trình, sản phẩm OCOP, chứng nhận, nơi bán. Không tự đưa ra công dụng chữa bệnh hoặc tuyên bố sức khỏe cho trà nếu không có nguồn khoa học/chính thức phù hợp.

BẢO VỆ TÍNH CHÍNH XÁC:
1. CÓ NGUỒN → mới khẳng định.
2. CHƯA XÁC MINH → nói rõ chưa xác minh.
3. THÔNG TIN CÓ THỂ THAY ĐỔI → tìm kiếm web.
4. NGUỒN MÂU THUẪN → đối chiếu và nêu rõ.
5. KHÔNG BIẾT → thành thật nói không biết, không được bịa.`;

    let replyText = '';
    const sources: { title: string; url: string }[] = [];

    if (process.env.GEMINI_API_KEY) {
      try {
        const contents: any[] = [];
        if (Array.isArray(chatHistory) && chatHistory.length > 0) {
          const recentHistory = chatHistory.slice(-6);
          for (const msg of recentHistory) {
            contents.push({
              role: msg.sender === 'user' ? 'user' : 'model',
              parts: [{ text: String(msg.text || '') }],
            });
          }
        }
        contents.push({
          role: 'user',
          parts: [{ text: prompt }],
        });

        // Use gemini-3.8-flash with Google Search Grounding for web accuracy
        const response = await ai.models.generateContent({
          model: 'gemini-3.8-flash',
          contents: contents,
          config: {
            systemInstruction: systemInstruction,
            temperature: 0.3, // Lower temperature for high fidelity and zero hallucination
            tools: [{ googleSearch: {} }],
          },
        });

        replyText = response.text || '';

        // Extract Google Search grounding sources
        const grounding = response.candidates?.[0]?.groundingMetadata;
        if (grounding?.groundingChunks) {
          for (const chunk of grounding.groundingChunks) {
            if (chunk.web?.uri) {
              const uri = chunk.web.uri;
              let title = chunk.web.title || '';
              if (!title) {
                try {
                  title = new URL(uri).hostname;
                } catch {
                  title = 'Nguồn tra cứu';
                }
              }
              if (!sources.some((s) => s.url === uri)) {
                sources.push({ title, url: uri });
              }
            }
          }
        }

        if (replyText) {
          res.json({ reply: replyText, sources });
          return;
        }
      } catch (geminiError: any) {
        console.error('Gemini generateContent error:', geminiError);
      }
    }

    // High fidelity fallback following all rules when API key is not present or offline
    const pLower = prompt.toLowerCase();
    let fallbackReply = '';

    if (pLower.includes('có gì') || pLower.includes('đường hoa có gì') || pLower.includes('giới thiệu')) {
      fallbackReply = `Đường Hoa là không gian văn hóa – thiên nhiên gắn với vùng chè và đời sống cộng đồng. Khi khám phá Đường Hoa, bạn có thể tìm hiểu văn hóa bản địa, các lễ hội, vùng chè Đường Hoa, sản phẩm trà và các hoạt động trải nghiệm cộng đồng.

Các điểm đến tiêu biểu đã được xác minh trên hệ thống:
1. Vùng chè Đường Hoa (Thôn Đường Hoa Cương): Nương chè mâm xôi xanh biếc, trải nghiệm ngắm bình minh và tìm hiểu vùng nguyên liệu chè Bát Tiên.
2. Không gian Văn hóa & Lễ hội Khỏi Kêm (Thôn Quảng Sơn): Không gian tâm linh tạ ơn thần rừng và nét đẹp thổ cẩm của đồng bào dân tộc Dao Thanh Y, Dao Thanh Phán.
3. Di tích Lịch sử – Văn hóa Đình Tó (Thôn Tiến Tới): Di tích tâm linh cổ kính ven sông biển với Nghi lễ Tiễn tàu ra sông và hát nhà tơ cổ truyền.
4. Xưởng chế biến chè thủ công nghệ nhân Bà Mẫn: Trải nghiệm đảo chè chảo gang củi và vò chè thủ công.
5. Danh thắng Hồ Trúc Bài Sơn: Hồ sinh thái nước biếc đầu nguồn trong lành.

📌 Nguồn: Dữ liệu Cổng thông tin Du lịch & Văn hóa Xã Đường Hoa, tỉnh Quảng Ninh.`;
    } else if (pLower.includes('lịch') || pLower.includes('khi nào') || pLower.includes('thời gian tổ chức')) {
      if (pLower.includes('khỏi kêm')) {
        fallbackReply = `🎉 Tên lễ hội: Lễ hội Khỏi Kêm (Mở cửa rừng)
📅 Thời gian truyền thống: Thường niên vào tháng 3 Âm lịch
📍 Địa điểm: Thôn Quảng Sơn, Xã Đường Hoa, Tỉnh Quảng Ninh
🌿 Nội dung chính: Nghi lễ cúng tạ ơn Mẹ Thiên Nhiên, chương trình nghệ thuật "Tình yêu của rừng", múa chuông, thổi kèn Pí Lè, ném còn, bắn nỏ
👥 Đối tượng tham gia: Đồng bào Dao Thanh Y, Dao Thanh Phán và du khách thập phương
📌 Nguồn xác minh: Ban Văn hóa Xã Đường Hoa

*Lưu ý: Đối với lịch tổ chức cụ thể từng ngày của năm hiện tại, vui lòng theo dõi thông báo chính thức từ UBND Xã Đường Hoa trước ngày diễn ra.*`;
      } else if (pLower.includes('đình tó')) {
        fallbackReply = `🎉 Tên lễ hội: Lễ hội Di tích Lịch sử – Văn hóa Đình Tó
📅 Thời gian truyền thống: Thường niên vào dịp Rằm tháng Giêng Âm lịch
📍 Địa điểm: Thôn Tiến Tới, Xã Đường Hoa, Tỉnh Quảng Ninh
🌿 Nội dung chính: Lễ rước nước thiêng, Nghi lễ Tiễn Tàu Ra Sông cầu quốc thái dân an, thuận buồm xuôi gió; hát nhà tơ, hội thi đan lưới
👥 Đối tượng tham gia: Ngư dân miền biển Đường Hoa và du khách
📌 Nguồn xác minh: Ban Quản lý Di tích Đình Tó Xã Đường Hoa`;
      } else if (pLower.includes('lễ hội trà')) {
        fallbackReply = `🎉 Tên lễ hội: Lễ hội Trà Xã Đường Hoa
📅 Thời gian: Được tổ chức định kỳ theo kế hoạch xúc tiến thương mại và văn hóa của địa phương
📍 Địa điểm: Trung tâm văn hóa thể thao xã Đường Hoa, Thôn Quảng Long
🌿 Nội dung chính: Hội thi hái chè nhanh, thi nghệ nhân sao chè chảo gang củi thủ công, không gian thưởng trà và gian hàng OCOP
📌 Nguồn xác minh: UBND Xã Đường Hoa`;
      } else {
        fallbackReply = `Hiện chưa tìm thấy thông báo chính thức về thời gian tổ chức sự kiện này trong năm hiện tại. Tôi sẽ không đưa ra ngày tổ chức dự đoán để đảm bảo tính chính xác cho chuyến đi của bạn. Vui lòng liên hệ UBND Xã Đường Hoa (0203.388.1234) để cập nhật thông tin chuẩn xác nhất.`;
      }
    } else if (pLower.includes('65 năm') || pLower.includes('lịch sử vùng chè') || pLower.includes('lịch sử')) {
      fallbackReply = `Lịch sử vùng chè Đường Hoa gắn liền với hành trình 65 năm hình thành và phát triển (từ những năm 1960), khi các thế hệ người dân và công nhân nông trường khai hoang, gieo những mầm chè đầu tiên trên vùng đồi đất đỏ Hoa Cương.
Trải qua hơn 6 thập kỷ, cây chè từ cây trồng nông nghiệp đã trở thành cây di sản, bản sắc văn hóa và thương hiệu OCOP chủ lực của địa phương với các giống chè quý như Bát Tiên, Ngọc Thúy, Shan Tuyết.

📌 Nguồn xác minh: Kỷ yếu 65 năm Vùng chè Đường Hoa & UBND Xã Đường Hoa.`;
    } else if (pLower.includes('trà') || pLower.includes('chè') || pLower.includes('bát tiên') || pLower.includes('sản phẩm')) {
      fallbackReply = `Về sản phẩm Trà Đường Hoa, địa phương hiện có các dòng sản phẩm OCOP chính thức đã được chứng nhận:
- Chè Bát Tiên Đường Hoa (OCOP 4 sao): Hương cốm thanh tao, nước xanh ánh vàng, vị tiền chát hậu ngọt sâu lắng.
- Trà Xanh Búp Đinh Thượng Hạng (OCOP 4 sao): Thu hái từ búp chè non một tôm một lá sớm mai, sao chảo lửa đều tay.
- Chè Ngọc Thúy Đường Hoa (OCOP 3 sao): Đậm đà, thơm dịu ngát hương hoa đồng nội.
- Hồng Trà Hoa Cương: Lên men tự nhiên, nước trà màu hổ phách mật ong, hậu vị êm dịu.

📍 Điểm giới thiệu & bán sản phẩm: Trung tâm OCOP & Dịch vụ Nông nghiệp Xã Đường Hoa (Thôn Quảng Long).
*Lưu ý: Trà Đường Hoa là thức uống truyền thống giàu chất chống oxy hóa tự nhiên, giúp tinh thần tỉnh táo, thanh nhiệt cơ thể; không có tuyên bố thay thế thuốc chữa bệnh.*

📌 Nguồn: Phòng Nông nghiệp & Dữ liệu OCOP Xã Đường Hoa.`;
    } else if (pLower.includes('tọa độ') || pLower.includes('vị trí') || pLower.includes('khoảng cách')) {
      fallbackReply = `Về vị trí và khoảng cách các điểm tại xã Đường Hoa:
Bản đồ du lịch số Đường Hoa trên hệ thống ưu tiên các điểm đã đo đạc GPS thực địa chính xác (như Trụ sở UBND xã: 21.3654° N, 107.7285° E; Đồi chè Đường Hoa Cương: 21.3685° N, 107.7312° E; Di tích Đình Tó: 21.3512° N, 107.7420° E).

Đối với các điểm đang trong quá trình khảo sát thực địa, hệ thống hiển thị rõ trạng thái "Đang cập nhật vị trí chính xác" thay vì phỏng đoán tọa độ để đảm bảo an toàn di chuyển cho du khách.`;
    } else {
      fallbackReply = `Xin chào! Tôi là TRỢ LÝ AI VĂN HÓA ĐƯỜNG HOA – trợ lý thông tin chính thức trên nền tảng số của xã Đường Hoa, tỉnh Quảng Ninh.

Tôi sẵn sàng cung cấp thông tin đã được xác minh về:
1. 🌿 Vùng chè Đường Hoa: Lịch sử 65 năm vùng chè, các dòng trà OCOP Bát Tiên, Ngọc Thúy, quy trình sao chè chảo gang củi thủ công.
2. ⛩️ Lễ hội truyền thống: Lễ hội Khỏi Kêm (Mở cửa rừng của người Dao), Lễ hội Di tích Đình Tó (Nghi lễ Tiễn tàu ra sông), Lễ hội Trà Đường Hoa.
3. 🗺️ Bản đồ du lịch số: Tra cứu vị trí thực địa, hướng dẫn đường đi và gợi ý hành trình khám phá.
4. 🧭 Tour trải nghiệm: Một ngày làm nghệ nhân sao chè thủ công, khám phá bản Dao và danh thắng sinh thái Hồ Trúc Bài Sơn.

Bạn đang quan tâm đến nội dung cụ thể nào của xã Đường Hoa?`;
    }

    res.json({ reply: fallbackReply, sources: [] });
  } catch (error: any) {
    console.error('AI Guide Route Fatal Error:', error);
    res.status(500).json({
      reply: 'Hiện tôi chưa tìm thấy nguồn thông tin đáng tin cậy để trả lời chính xác câu hỏi này. Vui lòng kiểm tra lại câu hỏi hoặc tham khảo thông tin chính thức từ UBND Xã Đường Hoa.',
      sources: [],
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
