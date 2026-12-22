import { Festival, TeaProduct, MapSpot, ExperienceTour, UserPhoto, Review, InvestmentProject, BrandPillar, ValueChainStep, InvestorInquiry, TravelItinerary } from '../types';
import { DUONG_HOA_TEA_HERO_IMAGE } from '../assets/duongHoaHero';
import { DAO_ETHNIC_FESTIVAL_IMAGE, KHOI_KEM_ACTUAL_STAGE_IMAGE } from '../assets/daoFestivalHero';
import { DUONG_HOA_TEA_FESTIVAL_IMAGE } from '../assets/duongHoaTeaFestival';
import { DINH_TO_FESTIVAL_IMAGE } from '../assets/dinhToFestival';
import batTienTeaImage from '../assets/images/regenerated_image_1786991284640.webp';
import shanTuyetTeaImage from '../assets/images/regenerated_image_1786991748802.webp';
import oolongTeaImage from '../assets/images/regenerated_image_1786991849270.webp';
import nonTomTeaImage from '../assets/images/regenerated_image_1786991977467.webp';
import teaGiftSetImage from '../assets/images/regenerated_image_1786992059998.webp';
import teaArtisanTourImage from '../assets/images/regenerated_image_1786994489137.jpg';
import seaAndTeaTourImage from '../assets/images/regenerated_image_1786992563272.jpg';
import suongSomTeaHillPhoto from '../assets/images/regenerated_image_1786992671205.jpg';
import daoPerformancePhoto from '../assets/images/regenerated_image_1786992893944.jpg';
import teaRoastingContestPhoto from '../assets/images/regenerated_image_1786993005233.jpg';
import dinhToSunsetPhoto from '../assets/images/regenerated_image_1786993319088.jpg';
import khoiKemTourImage from '../assets/images/regenerated_image_1786994352844.jpg';
import doiCheDuongHoaMapImage from '../assets/images/regenerated_image_1787209826295.jpg';
import ubndDuongHoaMapImage from '../assets/images/regenerated_image_1787210282198.jpg';
import hoTrucBaiSonMapImage from '../assets/images/regenerated_image_1787210419210.jpg';

export const DUONG_HOA_INFO = {
  name: 'Xã Đường Hoa',
  province: 'Tỉnh Quảng Ninh',
  description: 'Xã Đường Hoa được mệnh danh là thủ phủ chè miền Đông tỉnh Quảng Ninh, nổi tiếng với những đồi chè xanh mướt tít tắp, nét văn hóa độc đáo của đồng bào Dao Thanh Y, Dao Thanh Phán, Sán Chỉ cùng đời sống văn hóa biển lâu đời của bà con ngư dân Đình Tó.',
  area: '220.38 km²',
  population: 'Trên 17.254 người',
  ethnicities: 'Kinh, Dao Thanh Y, Dao Thanh Phán, Sán Chỉ, Tày',
  teaArea: 'Hơn 350 ha đồi chè xanh mát',
  coordinates: { lat: 21.3654, lng: 107.7285 },
  villages: [
    { name: 'Thôn Quảng Long', role: 'Trung tâm hành chính - Trụ sở UBND xã Đường Hoa & HTX Chè', center: { lat: 21.3654, lng: 107.7285 } },
    { name: 'Thôn Long Bình', role: 'Khu dân cư nông thôn mới, Làng nghề & Homestay sinh thái đồi chè', center: { lat: 21.3640, lng: 107.7290 } },
    { name: 'Thôn Đường Hoa Cương', role: 'Vùng lõi Đồi Chè Đường Hoa, đồi chè Bát Tiên & điểm ngắm cảnh', center: { lat: 21.3685, lng: 107.7312 } },
    { name: 'Thôn Quảng Sơn', role: 'Vùng đồi cao đồng bào Dao Thanh Y & Thanh Phán, Lễ hội Khỏi Kêm', center: { lat: 21.3780, lng: 107.7190 } },
    { name: 'Thôn Tiến Tới', role: 'Khu vực ven biển, Di tích lịch sử văn hóa Đình Tó & Bến thuyền', center: { lat: 21.3512, lng: 107.7420 } },
    { name: 'Thôn Tài Chi', role: 'Khu dân cư nông thôn, vùng sản xuất nông lâm nghiệp & đồi cây ăn quả', center: { lat: 21.3710, lng: 107.7220 } },
    { name: 'Thôn Đại Hoàng', role: 'Vùng trồng chè bạt ngàn, phát triển kinh tế nông lâm nghiệp sinh thái', center: { lat: 21.3620, lng: 107.7350 } },
    { name: 'Thôn Cái Lấm', role: 'Khu vực đồng bào các dân tộc, gìn giữ nét văn hóa bản địa đặc sắc', center: { lat: 21.3750, lng: 107.7380 } },
    { name: 'Thôn Pạc Sủi', role: 'Vùng đồi núi cao, cảnh quan thiên nhiên nguyên sơ và suối rừng xanh mát', center: { lat: 21.3820, lng: 107.7120 } },
    { name: 'Thôn Trúc Khê', role: 'Khu vực cảnh quan thung lũng đồi núi, kết nối vùng lòng hồ Trúc Bài Sơn', center: { lat: 21.3800, lng: 107.7050 } },
    { name: 'Khu vực Hồ Trúc Bài Sơn', role: 'Vùng danh thắng sinh thái hồ trên núi đầu nguồn', center: { lat: 21.3855, lng: 107.7075 } }
  ],
  boundaryPolygon: [
    [21.3940, 107.7020],
    [21.3900, 107.7280],
    [21.3810, 107.7490],
    [21.3620, 107.7560],
    [21.3430, 107.7490],
    [21.3440, 107.7250],
    [21.3570, 107.7070],
    [21.3800, 107.6940],
    [21.3940, 107.7020]
  ] as [number, number][]
};

export const FESTIVALS_DATA: Festival[] = [
  {
    id: 'khoi-kem',
    name: 'Lễ Hội Khỏi Kêm – Mở Cửa Rừng',
    subtitle: 'Nghi lễ mở cửa rừng và gìn giữ, lan tỏa những giá trị truyền thống',
    ethnicity: 'Dân tộc Dao Thanh Y và Thanh Phán',
    location: 'Sân khấu lễ hội Khỏi Kêm, Thôn Quảng Sơn, Xã Đường Hoa, TP Quảng Ninh',
    timeOfYear: 'Tháng 3 Âm lịch hằng năm (Dịp Lập Xuân - Mở Cửa Rừng)',
    description: 'Lễ hội KHỎI KÊM không chỉ là một nghi thức mở cửa rừng, cầu cho một năm sản xuất mới gặp nhiều may mắn, mưa thuận, gió hòa, mùa màng bội thu. Mà Lễ hội là cánh cửa mở ra vẻ đẹp tâm linh, văn hóa và lòng hiếu khách của người Dao vùng cao Đường Hoa.\n\nVề Lễ hội Khỏi Kêm Đường Hoa, ngoài các hoạt động sôi nổi tại lễ hội, tìm hiểu về phong tục tập quán và những nét văn hóa độc đáo, bản sắc của người Dao Thanh Y, Dao Thanh Phán... các bạn còn có cơ hội trải nghiệm, thỏa sức ngắm phong cảnh thiên nhiên hữu tình, mây ôm ấp núi, những rừng quế, đồi keo, ruộng bậc thang, vẻ đẹp hùng vĩ của hồ đập Trúc Bài Sơn .... Chắc chắn sẽ để lại ấn tượng sâu sắc, kỷ niệm đẹp về vùng đất và con người nơi đây.',
    image: KHOI_KEM_ACTUAL_STAGE_IMAGE,
    imageCaption: 'Sân khấu hóa nghi lễ Khỏi Kêm & Mở cửa rừng',
    secondaryImage: DAO_ETHNIC_FESTIVAL_IMAGE,
    secondaryImageCaption: 'Chương trình nghệ thuật “Tình yêu của rừng” & Sắc màu Dao',
    audioStory: 'Chương trình sân khấu hóa nghi lễ Khỏi Kêm – Mở cửa rừng và chương trình nghệ thuật đặc sắc với chủ đề “Tình yêu của rừng” là sinh hoạt văn hóa tín ngưỡng quy mô lớn của người Dao Thanh Y và Dao Thanh Phán ở Đường Hoa. Nghi lễ mang đậm ý nghĩa tâm linh tôn thờ Mẹ Thiên Nhiên, thần rừng và tổ tiên; kết hợp cùng chương trình nghệ thuật “Tình yêu của rừng” với những tiết mục ca múa nhạc dân tộc, làn điệu Pả Dung và vũ khúc lá chè xanh rực rỡ, ca ngợi tình yêu thiên nhiên, đất và người Đường Hoa. Không chỉ là một sự kiện văn hóa, lễ hội Khỏi Kêm mang đậm ý nghĩa tâm linh gắn với tín ngưỡng tôn thờ tự nhiên và tổ tiên. Đây là dịp để cộng đồng cầu mong mưa thuận gió hòa, mùa màng bội thu, đồng thời nhắc nhở con cháu về ý thức gìn giữ rừng và bảo tồn những giá trị văn hóa truyền thống.',
    highlights: [
      'Chương trình sân khấu hóa nghi lễ Khỏi Kêm – Mở cửa rừng trang trọng',
      'Chương trình nghệ thuật đặc sắc với chủ đề “Tình yêu của rừng”',
      'Hoạt động văn hóa truyền thống: Trình diễn trang phục thêu tay Dao Thanh Y & Dao Thanh Phán, hát Pả Dung, Soóng Cọ',
      'Thi đấu thể thao dân tộc: Đẩy gậy, kéo co, đẽo quế, vấn tóc',
      'Trải nghiệm không gian văn hoá Trúc Bài Sơn & thưởng ngoạn danh thắng hồ trên núi',
      'Thưởng thức các sản phẩm OCOP đặc trưng (Trà Bát Tiên, quế Đường Hoa, bánh dày ngũ sắc, ẩm thực dân tộc)'
    ],
    traditions: [
      {
        title: 'Chương trình nghệ thuật “Tình yêu của rừng”',
        detail: 'Chùm tiết mục ca múa kịch nghệ thuật tái hiện tình yêu thủy chung son sắt giữa con người và thiên nhiên rừng xanh, suối nguồn nuôi dưỡng nương chè ngát hương của vùng đất Đường Hoa.'
      },
      {
        title: 'Trải nghiệm không gian văn hoá Trúc Bài Sơn',
        detail: 'Hòa mình vào không gian văn hóa sinh thái Trúc Bài Sơn hùng vĩ, khám phá nét đẹp văn hóa người Dao bản địa, trải nghiệm văn hóa ẩm thực vùng cao và ngắm nhìn cảnh sắc non nước Đường Hoa thơ mộng.'
      }
    ],
    articleUrl: 'https://baophapluat.vn/sac-mau-dao-giua-nui-rung-dong-bac-cau-chuyen-tu-le-hoi-khoi-kem.html?fbclid=IwY2xjawTzWN5wZG9mAWV4dG4DYWVtAjExAHNydGMGYXBwX2lkEDIyMjAzOTE3ODgyMDA4OTIAAR6R6NawIY9o3ZrFqWAs_v1iitIfJtDJG8yQQnxM0NrSCGWrrYDT760DQj9gOg_aem_1qhXQZkS-_1_zHkJoRnQtw',
    newsSource: {
      title: 'Sắc màu Dao giữa núi rừng Đông Bắc: Câu chuyện từ lễ hội Khỏi Kêm',
      publisher: 'Báo Pháp Luật Việt Nam',
      url: 'https://baophapluat.vn/sac-mau-dao-giua-nui-rung-dong-bac-cau-chuyen-tu-le-hoi-khoi-kem.html?fbclid=IwY2xjawTzWN5wZG9mAWV4dG4DYWVtAjExAHNydGMGYXBwX2lkEDIyMjAzOTE3ODgyMDA4OTIAAR6R6NawIY9o3ZrFqWAs_v1iitIfJtDJG8yQQnxM0NrSCGWrrYDT760DQj9gOg_aem_1qhXQZkS-_1_zHkJoRnQtw'
    },
    driveFolderUrl: 'https://drive.google.com/drive/folders/14zJQ8hj_gsoLW32DcofMg4-ckp-sHi5V?usp=sharing',
    secondaryDriveFolderUrl: 'https://drive.google.com/drive/folders/12VaThFZDDmroJmYQE5kiz6gzsvXg7Alj?usp=sharing',
    videoUrl: 'https://www.facebook.com/reel/2717917015268282/',
    videoIframe: 'https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F2717917015268282%2F&show_text=false&width=267&t=0'
  },
  {
    id: 'tra-duong-hoa',
    name: 'Lễ Hội Trà Đường Hoa',
    subtitle: 'Tôn vinh Danh Trà & Nghệ Nhân Sao Chè Đường Hoa',
    ethnicity: 'Cộng đồng nhân dân xã Đường Hoa',
    location: 'Sân trung tâm Văn hóa Chè Đường Hoa & Đồi chè Bát Tiên',
    timeOfYear: 'Tháng 8 Dương lịch (Mùa thu hoạch chè)',
    description: 'Lễ hội được tổ chức thường niên nhằm quảng bá sản phẩm Trà Đường Hoa, ôn lại hành trình hình thành và phát triển vùng chè, đồng thời thu hút đầu tư, nâng cao chất lượng, giá trị và sức cạnh tranh của sản phẩm trà, hướng tới xây dựng thương hiệu “Trà Đường Hoa – tinh hoa trà biển”.',
    image: DUONG_HOA_TEA_FESTIVAL_IMAGE,
    imageCaption: 'Lễ hội Trà Đường Hoa & Tôn vinh Cây chè Di sản',
    secondaryImage: teaRoastingContestPhoto,
    secondaryImageCaption: 'Hái chè trên những đồi chè Đường Hoa',
    audioStory: 'Lễ hội được tổ chức nhằm quảng bá sản phẩm Trà Đường Hoa, ôn lại hành trình 65 năm hình thành và phát triển vùng chè, đồng thời thu hút đầu tư, nâng cao chất lượng, giá trị và sức cạnh tranh của sản phẩm trà, hướng tới xây dựng thương hiệu “Trà Đường Hoa – tinh hoa trà biển”. Phát biểu khai mạc, đồng chí Trần Đức Dũng, Phó Bí thư Đảng ủy, Chủ tịch UBND xã Đường Hoa nhấn mạnh, cây chè đã trở thành một phần bản sắc của vùng đất Đường Hoa. Từ khi Nông trường Đường Hoa Cương được thành lập năm 1961, các thế hệ người làm chè đã không ngừng vun đắp, gìn giữ và nâng tầm thương hiệu Trà Đường Hoa. Đồng chí cho biết, xã đang triển khai Đề án phát triển, nâng cao giá trị và sức cạnh tranh vùng chè giai đoạn 2026-2030, định hướng đến năm 2040, theo hướng an toàn, hữu cơ, chế biến sâu, gắn với chuyển đổi số và du lịch trải nghiệm. Đến nay, Trà Đường Hoa có 12 sản phẩm OCOP, gồm 6 sản phẩm 5 sao, 4 sản phẩm 4 sao và 2 sản phẩm 3 sao. Điểm nhấn tại lễ khai mạc là công bố và đón nhận Bằng công nhận Cây Chè Di sản Việt Nam. Đây là sự ghi nhận giá trị lịch sử, văn hóa, khoa học và sinh thái của những cây chè cổ, góp phần bảo tồn nguồn gen quý và tạo nền tảng phát triển thương hiệu Trà Đường Hoa gắn với du lịch sinh thái, trải nghiệm. Cũng tại chương trình, xã Đường Hoa tổ chức nghi thức “Khởi sinh” tưới nước cho cây chè và trao cây chè giống cho thế hệ trẻ, gửi gắm thông điệp về sự kế thừa, trách nhiệm gìn giữ và phát triển nghề chè cho các thế hệ mai sau. Trong khuôn khổ lễ khai mạc, Nhân dân và du khách được thưởng thức chương trình nghệ thuật “Hương sắc Đường Hoa”, nghệ thuật pha trà và trình diễn áo dài kết hợp mời trà. Các hoạt động góp phần tái hiện hành trình phát triển vùng chè hơn 65 năm, giới thiệu vẻ đẹp của đồi chè, văn hóa trà Việt và bản sắc văn hóa các dân tộc trên địa bàn. Lễ hội Trà Đường Hoa năm 2026 là dịp quảng bá tiềm năng, cảnh quan, văn hóa và con người địa phương; đồng thời mở ra cơ hội phát triển du lịch nông nghiệp, sinh thái, trải nghiệm, thu hút du khách, doanh nghiệp và nhà đầu tư, góp phần đưa Trà Đường Hoa vươn xa, khẳng định vị thế trên thị trường.',
    highlights: [
      'Công bố & Đón nhận Bằng công nhận Cây Chè Di sản Việt Nam',
      'Nghi thức “Khởi sinh” tưới nước và trao cây chè giống cho thế hệ trẻ',
      'Chương trình nghệ thuật “Hương sắc Đường Hoa” & Trình diễn Áo dài mời trà',
      'Không gian trưng bày 12 sản phẩm Trà Đường Hoa đạt chuẩn OCOP (6 sản phẩm 5 sao)',
      'Hội thi sao chè thủ công trên chảo gang & Nghệ thuật pha trà tinh hoa'
    ],
    traditions: [
      {
        title: 'Hội thi Búp Chè Vàng',
        detail: 'Các đội thi từ các thôn trong xã Đường Hoa thi tài hái búp chè tiêu chuẩn "1 tôm 2 lá" vừa nhanh vừa đúng kỹ thuật.'
      },
      {
        title: 'Sao chè chảo gang lửa củi',
        detail: 'Bí quyết đảo chè bằng tay trần trên chảo nóng để giữ trọn lượng tinh dầu và sắc xanh tự nhiên của chè Đường Hoa.'
      }
    ],
    articleUrl: 'https://baoquangninh.vn/tung-bung-khai-mac-le-hoi-tra-duong-hoa-nam-2026-post3417785.html?fbclid=IwY2xjawTzajxwZG9mAWV4dG4DYWVtAjExAHNydGMGYXBwX2lkEDIyMjAzOTE3ODgyMDA4OTIAAR6e7rgew-kiRlunDL_283Z0PRItsxWYiR7xrSZ4jexRgjnwdFfUFWAkyP-HLA_aem_tM8aLae_Dhap7AZXpiq0KA',
    videoUrl: 'https://www.facebook.com/reel/2717917015268282/',
    videoIframe: 'https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F2717917015268282%2F&show_text=false&width=267&t=0',
    newsSource: {
      title: 'Tưng bừng khai mạc Lễ hội Trà Đường Hoa năm 2026',
      publisher: 'Báo Quảng Ninh',
      url: 'https://baoquangninh.vn/tung-bung-khai-mac-le-hoi-tra-duong-hoa-nam-2026-post3417785.html?fbclid=IwY2xjawTzajxwZG9mAWV4dG4DYWVtAjExAHNydGMGYXBwX2lkEDIyMjAzOTE3ODgyMDA4OTIAAR6e7rgew-kiRlunDL_283Z0PRItsxWYiR7xrSZ4jexRgjnwdFfUFWAkyP-HLA_aem_tM8aLae_Dhap7AZXpiq0KA'
    }
  },
  {
    id: 'dinh-to',
    name: 'Lễ Hội Đình Tó',
    subtitle: 'Di sản văn hóa biển đảo, Nghi lễ tiễn tàu ra sông & Tín ngưỡng cầu ngư xã Đường Hoa',
    ethnicity: 'Cộng đồng cư dân biển Đường Hoa',
    location: 'Di tích Đình Tó, Thôn Tiến Tới, Xã Đường Hoa, TP Quảng Ninh',
    timeOfYear: 'Tháng Giêng Âm lịch hàng năm (Lễ hội truyền thống)',
    description: 'Lễ hội Đình Tó là nét sinh hoạt văn hóa tâm linh và lễ hội dân gian đặc sắc của nhân dân xã Đường Hoa, tôn vinh công đức các bậc Thành hoàng, tiền nhân lập làng và cầu cho một mùa mưa thuận gió hòa, sóng yên biển lặng, tàu thuyền vươn khơi bội thu tôm cá.',
    articleUrl: 'https://drive.google.com/drive/folders/1uGaIPcrpc8rmpaJkIi3XIK1gSC1xgTxJ?usp=sharing',
    driveFolderUrl: 'https://drive.google.com/drive/folders/1uGaIPcrpc8rmpaJkIi3XIK1gSC1xgTxJ?usp=sharing',
    videoUrl: 'https://www.facebook.com/reel/2717917015268282/',
    videoIframe: 'https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F2717917015268282%2F&show_text=false&width=267&t=0',
    image: DINH_TO_FESTIVAL_IMAGE,
    imageCaption: 'Lễ hội Đình Tó & Di sản văn hóa biển',
    secondaryImage: dinhToSunsetPhoto,
    secondaryImageCaption: 'Bến thuyền & Hoàng hôn ven biển Đình Tó',
    audioStory: 'Lễ hội Đình Tó xã Đường Hoa. Phần Lễ trang nghiêm với Lễ rước nước: Đoàn rước xuất hành từ Đình Tó ra cửa biển để xin rước nguồn nước thiêng về Đình. Lễ dâng hương: Dâng nén tâm hương lên các bậc Thành hoàng, tiền nhân đã có công với làng với nước. Lễ tế cỗ mặn và lễ cáo trạng với lễ vật thành kính, cùng làn điệu Hát nhà tơ, hát cửa đình phục vụ cộng đồng. Phần Hội năm nay diễn ra sôi động với chuỗi các trò chơi dân gian đặc sắc: Kéo co thể hiện tinh thần đoàn kết, Thi đan lưới tái hiện hình ảnh lao động của ngư dân làng biển, Bịt mắt bắt vịt và Bịt mắt đập niêu mang lại tiếng cười sảng khoái cho nhân dân và du khách.',
    highlights: [
      'Lễ rước nước thiêng từ cửa biển về Đình Tó',
      'Lễ dâng hương & Lễ tế cỗ mặn, lễ cáo trạng trang nghiêm',
      'Trình diễn diễn xướng Hát nhà tơ, hát cửa đình cổ truyền',
      'Hội thi đan lưới của ngư dân làng biển',
      'Thi đấu kéo co, bịt mắt bắt vịt, bịt mắt đập niêu sôi nổi'
    ],
    ceremonies: [
      {
        title: 'Lễ rước nước',
        description: 'Đoàn rước sẽ trang nghiêm xuất hành từ Đình Tó ra cửa biển để xin rước nguồn nước thiêng về Đình.'
      },
      {
        title: 'Lễ dâng hương',
        description: 'Dâng nén tâm hương lên các bậc Thành hoàng, tiền nhân đã có công với làng với nước.'
      },
      {
        title: 'Lễ tế cỗ mặn và lễ cáo trạng',
        description: 'Thực hiện nghi thức truyền thống với lễ vật thành kính.'
      },
      {
        title: 'Hát nhà tơ, hát cửa đình',
        description: 'Trình diễn các làn điệu dân ca cổ, hát thờ phục vụ cộng đồng.'
      }
    ],
    folkGames: [
      {
        title: 'Kéo co',
        description: 'Thi đấu giữa các đội, thể hiện tinh thần đoàn kết.'
      },
      {
        title: 'Thi đan lưới',
        description: 'Tái hiện hình ảnh lao động của ngư dân vùng biển.'
      },
      {
        title: 'Bịt mắt bắt vịt',
        description: 'Trò chơi vui nhộn thu hút đông đảo người tham gia.'
      },
      {
        title: 'Bịt mắt đập niêu',
        description: 'Thử thách sự khéo léo và mang lại tiếng cười sảng khoái.'
      },
      {
        title: 'Trò chơi dân gian khác',
        description: 'Giao lưu thể thao, các trò chơi tương tác dân gian truyền thống.'
      }
    ],
    traditions: [
      {
        title: 'Nghi thức Phần Lễ (Trang nghiêm & Thành kính)',
        detail: 'Bao gồm Lễ rước nước thiêng từ biển, Lễ dâng hương Thành hoàng tiền nhân, Lễ tế cỗ mặn, lễ cáo trạng và làn điệu Hát nhà tơ - hát cửa đình linh thiêng.'
      },
      {
        title: 'Không khí Phần Hội (Sôi động & Gắn kết)',
        detail: 'Sôi nổi với chuỗi trò chơi dân gian đặc sắc: Kéo co đoàn kết, Thi đan lưới ngư dân, Bịt mắt bắt vịt, Bịt mắt đập niêu cùng nhiều hoạt động văn hóa dân gian.'
      }
    ]
  }
];

export const TEA_PRODUCTS: TeaProduct[] = [
  {
    id: 'tea-bach-mau-don',
    name: 'Bạch Mẫu Đơn Đường Hoa',
    grade: 'Thượng Hạng OCOP 4 Sao',
    price: 275000,
    unit: 'Hộp 200g',
    image: batTienTeaImage,
    description: 'Bạch Mẫu Đơn Đường Hoa thuộc dòng Bạch trà tinh tuyển, được làm héo và lên men nhẹ, có lớp hương thanh khiết, thoảng hoa, thoảng mật ong ngọt ngào và tinh tế.',
    tasteProfile: ['Hương hoa thanh khiết', 'Thoảng mật ong', 'Lên men nhẹ tinh tế', 'Bạch trà tinh tuyển'],
    brewingGuide: {
      temp: '85°C - 90°C',
      time: '45 - 60 giây',
      ratio: '5g trà / 150ml nước'
    },
    featured: true
  },
  {
    id: 'tea-shan-tuyet',
    name: 'Chè Shan Tuyết Cổ Thụ Đường Hoa',
    grade: 'Đặc Sản Cao Cấp',
    price: 320000,
    unit: 'Hộp 500g',
    image: shanTuyetTeaImage,
    description: 'Búp chè có lớp lông tuyết trắng muốt từ các gốc chè cổ thụ vùng đồi cao Khỏi Kêm. Trà có hương sương núi, vị đậm đà thanh khiết quý phái.',
    tasteProfile: ['Hương núi rừng', 'Vị đượm đà', 'Tuyết trắng óng', 'Độ bền nước 5-7 lần'],
    brewingGuide: {
      temp: '90°C - 95°C',
      time: '60 giây',
      ratio: '6g trà / 180ml nước'
    },
    featured: true
  },
  {
    id: 'tea-oolong',
    name: 'Trà Ô Long Đường Hoa Premium',
    grade: 'Xuất Khẩu Cao Cấp',
    price: 265000,
    unit: 'Hộp 100g',
    image: oolongTeaImage,
    description: 'Quy trình lên men bán phần 30% giúp hạt trà viên nén giữ nguyên dưỡng chất, khi pha nở bung búp trà tươi xanh, tỏa hương hoa mộc tịnh khiết.',
    tasteProfile: ['Mùi hoa mộc', 'Vị êm dịu', 'Màu nước mật nương', 'Ít đắng chát'],
    brewingGuide: {
      temp: '95°C',
      time: '40 - 50 giây',
      ratio: '7g trà / 200ml nước'
    },
    featured: true
  },
  {
    id: 'tea-non-tom',
    name: 'Lục trà Đường Hoa',
    grade: 'Truyền Thống Tinh Tuyển',
    price: 550000,
    unit: 'Túi Hút Chân Không 200g',
    image: nonTomTeaImage,
    description: 'Chè hái theo tiêu chuẩn 1 tôm 1 lá non tươi hái đúng giờ sương tan. Được sao chảo gang củi thủ công bởi nghệ nhân Đường Hoa.',
    tasteProfile: ['Chát dịu chuẩn vị', 'Ngọt sâu', 'Cánh chè xoăn tôm', 'Thơm nồng'],
    brewingGuide: {
      temp: '85°C',
      time: '45 giây',
      ratio: '5g trà / 150ml nước'
    }
  },
  {
    id: 'tea-gift-set',
    name: 'Bộ Quà Tặng Lễ Hội Trà Đường Hoa',
    grade: 'Hộp Quà Sang Trọng',
    price: 20000,
    priceDisplay: '20.000 đ - 45.000 đ',
    unit: 'Tép trà 8gr dùng thử Danh Trà Đường Hoa',
    image: teaGiftSetImage,
    description: 'Trọn bộ quà tặng tinh hoa Đường Hoa gồm Chè Bát Tiên, Trà Ô Long, Chè Shan Tuyết kèm bộ chén trà gốm sứ cao cấp. Món quà ý nghĩa cho đối tác và người thân.',
    tasteProfile: ['Đa dạng vị danh trà', 'Bao bì sơn mài cao cấp', 'Kèm thiệp giới thiệu di sản'],
    brewingGuide: {
      temp: 'Tùy loại trà',
      time: 'Theo sách hướng dẫn đi kèm',
      ratio: 'Bộ quà tặng cao cấp'
    },
    featured: true
  }
];

export const MAP_SPOTS: MapSpot[] = [
  {
    id: 'spot-dinh-to',
    name: 'Di Tích Lịch Sử – Văn Hóa Đình Tó',
    category: 'culture',
    categoryLabel: 'Văn Hóa',
    lat: 21.3512,
    lng: 107.7420,
    isVerifiedCoordinates: true,
    address: 'Thôn Tiến Tới, Xã Đường Hoa, TP Quảng Ninh',
    village: 'Thôn Tiến Tới',
    description: 'Di tích tâm linh lâu đời hướng ra vùng cửa biển xã Đường Hoa. Nơi tổ chức Lễ hội Đình Tó hằng năm với Nghi Lễ Tiễn Tàu Ra Sông trang nghiêm, Lễ rước nước thiêng, hát nhà tơ và hội thi đan lưới truyền thống của bà con ngư dân miền biển.',
    image: DINH_TO_FESTIVAL_IMAGE,
    rating: 4.9,
    highlights: ['Nghi lễ tiễn tàu ra sông linh thiêng', 'Chiêm bái kiến trúc đình cổ miền biển', 'Bến thuyền ngắm hoàng hôn cửa biển & tìm hiểu đời sống ngư dân'],
    audioGuide: 'Đình Tó là chốn thiêng gắn bó mật thiết với đời sống tâm linh, nghi lễ tiễn tàu ra sông cầu phong điều vũ thuận của bà con ngư dân Đường Hoa...',
    openingHours: '07:00 - 18:00 hàng ngày (Dịp lễ hội mở cả ngày đêm)',
    contact: '0977.345.678 (Ban Quản Lý Di Tích Đình Tó)',
    website: 'https://duonghoa.quangninh.gov.vn',
    tourInfo: 'Điểm đến trong Tuyến Di Sản Biển & Vùng Chè Đường Hoa',
    hasTour: true
  },
  {
    id: 'spot-khoi-kem',
    name: 'Không Gian Văn Hóa & Lễ Hội Khỏi Kêm',
    category: 'festival',
    categoryLabel: 'Lễ Hội',
    lat: 21.3780,
    lng: 107.7190,
    isVerifiedCoordinates: true,
    address: 'Thôn Quảng Sơn, Xã Đường Hoa, TP Quảng Ninh',
    village: 'Thôn Quảng Sơn',
    description: 'Địa bàn đồi cao sinh sống lâu đời của đồng bào dân tộc Dao Thanh Y và Dao Thanh Phán xã Đường Hoa. Nơi diễn ra nghi lễ Khỏi Kêm – Mở cửa rừng linh thiêng cùng chương trình nghệ thuật “Tình yêu của rừng” và bảo tồn cây chè cổ thụ.',
    image: DAO_ETHNIC_FESTIVAL_IMAGE,
    rating: 4.8,
    highlights: ['Không gian văn hóa Dao Thanh Y & Dao Thanh Phán', 'Nghi lễ Khỏi Kêm – Mở cửa rừng & nghệ thuật Tình yêu của rừng', 'Quần thể cây chè cổ thụ & rừng quế vùng cao'],
    audioGuide: 'Khỏi Kêm là không gian tín ngưỡng thiêng liêng tôn vinh Mẹ Thiên Nhiên và cội nguồn của đồng bào Dao xã Đường Hoa...',
    openingHours: 'Tự do tham quan (Lễ hội chính thức tháng 3 Âm lịch)',
    contact: '0983.456.789 (Trưởng thôn Quảng Sơn)',
    tourInfo: 'Tour Sắc Màu Dao Khỏi Kêm & Rừng Quế Đường Hoa',
    hasTour: true
  },
  {
    id: 'spot-le-hoi-tra',
    name: 'Không Gian Lễ Hội Trà Xã Đường Hoa',
    category: 'festival',
    categoryLabel: 'Lễ Hội',
    lat: 21.3665,
    lng: 107.7295,
    isVerifiedCoordinates: true,
    address: 'Khu trung tâm lễ hội & SVĐ Xã Đường Hoa, Thôn Quảng Long, TP Quảng Ninh',
    village: 'Thôn Quảng Long',
    description: 'Trung tâm tổ chức Lễ hội Trà Đường Hoa thường niên quy mô cấp xã và khu vực. Nơi hội tụ các hội thi hái chè nhanh, thi nghệ nhân sao chè chảo gang củi, trưng bày gian hàng OCOP và không gian thưởng trà đạo.',
    image: DUONG_HOA_TEA_FESTIVAL_IMAGE,
    rating: 4.9,
    highlights: ['Hội thi hái chè nhanh của các nghệ nhân', 'Thi sao chè chảo gang củi thủ công truyền thống', 'Gian hàng thưởng trà và triển lãm OCOP'],
    audioGuide: 'Lễ hội Trà Đường Hoa là ngày hội tôn vinh cây chè di sản, người trồng chè và nghệ nhân sao chè của vùng đất Đường Hoa...',
    openingHours: 'Mở cửa tự do trong tuần lễ hội trà',
    contact: '0203.388.1234 (UBND Xã Đường Hoa)',
    tourInfo: 'Tour Tham gia Lễ Hội Trà & Học Sao Chè',
    hasTour: true
  },
  {
    id: 'spot-doi-che-duong-hoa',
    name: 'Vùng Chè Trọng Điểm Xã Đường Hoa',
    category: 'tea_area',
    categoryLabel: 'Vùng Chè',
    lat: 21.3685,
    lng: 107.7312,
    isVerifiedCoordinates: true,
    address: 'Thôn Đường Hoa Cương, Xã Đường Hoa, TP Quảng Ninh',
    village: 'Thôn Đường Hoa Cương',
    description: 'Vùng chè trọng điểm rộng lớn với các nương chè mâm xôi uốn lượn xanh biếc mướt mát, khí hậu trong lành quanh năm. Điểm trải nghiệm ngắm cảnh, chụp hình và tìm hiểu quy trình canh tác trà Bát Tiên nổi tiếng.',
    image: doiCheDuongHoaMapImage,
    rating: 4.9,
    highlights: ['Săn sương sớm & ngắm bình minh đồi chè', 'Trải nghiệm mặc trang phục dân tộc chụp ảnh', 'Tham gia hái búp chè tươi cùng bà con nông dân'],
    audioGuide: 'Chào mừng quý khách đến với vùng Đồi Chè Đường Hoa xanh mướt ngút ngàn, biểu tượng kinh tế nông nghiệp di sản của địa phương...',
    openingHours: '05:30 - 18:30 hàng ngày',
    contact: '0982.123.456 (Ban Quản Lý Đồi Chè Đường Hoa)',
    tourInfo: 'Tour Một ngày làm nghệ nhân hái chè Đường Hoa',
    hasTour: true
  },
  {
    id: 'spot-xuong-tra-ba-man',
    name: 'Điểm Trải Nghiệm Hái & Chế Biến Trà Thủ Công Nghệ Nhân',
    category: 'experience',
    categoryLabel: 'Trải Nghiệm',
    lat: 21.3621,
    lng: 107.7250,
    isVerifiedCoordinates: true,
    address: 'Xưởng Chè Nghệ Nhân Bà Mẫn, Thôn Đường Hoa Cương, Xã Đường Hoa, TP Quảng Ninh',
    village: 'Thôn Đường Hoa Cương',
    description: 'Cơ sở lưu giữ nghề sao chè chảo gang củi truyền thống của xã Đường Hoa. Nơi du khách được tận mắt theo dõi và thực hành quy trình vò chè, diệt men và sao chè thủ công cùng các nghệ nhân lão thành.',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    highlights: ['Trải nghiệm đảo chè chảo gang củi', 'Thưởng thức chén trà nóng thơm vừa ra lò', 'Tự đóng gói bao bì trà lưu niệm mang về'],
    audioGuide: 'Tại các xưởng trà nghệ nhân xã Đường Hoa, ngọn lửa củi sao chè gìn giữ hương vị trà truyền thống suốt nhiều thập kỷ...',
    openingHours: '08:00 - 17:30',
    contact: '0913.888.999 (Nghệ nhân chè)',
    tourInfo: 'Tour Trải nghiệm nghệ nhân sao chè thủ công 1 ngày',
    hasTour: true
  },
  {
    id: 'spot-mua-tra-duong-hoa',
    name: 'Điểm Giới Thiệu & Bán Sản Phẩm Trà Đường Hoa OCOP',
    category: 'tea_shop',
    categoryLabel: 'Mua Trà',
    lat: 21.3658,
    lng: 107.7288,
    isVerifiedCoordinates: true,
    address: 'Trung Tâm OCOP & Dịch Vụ Nông Nghiệp, Thôn Quảng Long, Xã Đường Hoa, TP Quảng Ninh',
    village: 'Thôn Quảng Long',
    description: 'Điểm bán chính thức các sản phẩm OCOP Trà Đường Hoa đạt tiêu chuẩn chất lượng cao: Bạch Mẫu Đơn OCOP 4 sao, Shan Tuyết Cổ Thụ, Trà Ô Long Premium và Lục Trà Nõn Tôm đóng hộp quà tặng.',
    image: batTienTeaImage,
    rating: 5.0,
    highlights: ['Trưng bày đầy đủ các dòng danh trà Đường Hoa', 'Bàn trà thử nếm miễn phí cho du khách', 'Hộp quà tặng du lịch sang trọng & tem truy xuất nguồn gốc'],
    openingHours: '07:30 - 20:00 hàng ngày',
    contact: '0968.111.222 (Phụ trách bán hàng OCOP)',
    website: 'https://duonghoatea.quangninh.gov.vn'
  },
  {
    id: 'spot-ho-truc-bai-son',
    name: 'Khu Danh Thắng Sinh Thái Hồ Trúc Bài Sơn',
    category: 'sightseeing',
    categoryLabel: 'Điểm Tham Quan',
    lat: 21.3855,
    lng: 107.7075,
    isVerifiedCoordinates: true,
    address: 'Khu vực Hồ Trúc Bài Sơn, Xã Đường Hoa, TP Quảng Ninh',
    village: 'Khu vực Hồ Trúc Bài Sơn',
    description: 'Công trình hồ thủy lợi đầu nguồn cảnh quan non xanh nước biếc hùng vĩ trên địa bàn xã Đường Hoa, mang đến bầu không khí mát rượi và hệ sinh thái rừng tự nhiên trù phú.',
    image: hoTrucBaiSonMapImage,
    rating: 4.8,
    highlights: ['Du thuyền ngoạn cảnh lòng hồ nước biếc', 'Không khí sinh thái trong lành, mát mẻ quanh năm', 'Điểm check-in dã ngoại ven hồ nguyên sơ'],
    audioGuide: 'Hồ Trúc Bài Sơn là lá phổi xanh điều hòa nguồn nước cho những cánh đồng và nương chè trù phú của xã Đường Hoa.',
    openingHours: '06:00 - 18:00 hàng ngày',
    contact: '0979.234.567',
    tourInfo: 'Tour Du ngoạn hồ trên núi Trúc Bài Sơn',
    hasTour: true
  },
  {
    id: 'spot-quan-tra-dao',
    name: 'Vọng Trà Quán & Đài Ngắm Cảnh Đồi Chè',
    category: 'sightseeing',
    categoryLabel: 'Điểm Tham Quan',
    lat: 21.3710,
    lng: 107.7350,
    isVerifiedCoordinates: true,
    address: 'Đỉnh Đồi Chè Thôn Đường Hoa Cương, Xã Đường Hoa, TP Quảng Ninh',
    village: 'Thôn Đường Hoa Cương',
    description: 'Chòi ngắm cảnh bằng gỗ mộc trên đỉnh đồi chè, nơi du khách vừa ngắm trọn cảnh sắc thung lũng nương chè xanh ngát 360 độ, vừa nhâm nhi ấm trà Bát Tiên thơm đượm ngắm hoàng hôn.',
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    highlights: ['Tầm nhìn 360 độ ngắm toàn cảnh đồi chè', 'Thưởng thức nghệ thuật pha trà ấm đất nung', 'Điểm ngắm hoàng hôn & săn mây lý tưởng'],
    openingHours: '06:30 - 18:30',
    contact: '0968.111.222'
  },
  {
    id: 'spot-homestay-green-hills',
    name: 'Homestay Sinh Thái & Ẩm Thực Bản Địa Đồi Chè',
    category: 'cuisine',
    categoryLabel: 'Ẩm Thực',
    lat: 21.3640,
    lng: 107.7290,
    isVerifiedCoordinates: true,
    address: 'Thôn Long Bình, Xã Đường Hoa, TP Quảng Ninh',
    village: 'Thôn Long Bình',
    description: 'Không gian lưu trú nhà vườn sinh thái giữa khung cảnh nương chè. Phục vụ các món ăn đặc sản vùng cao: Gà đồi hấp lá chè tươi Đường Hoa, cá suối nướng than hồng, rau rừng và đốt lửa trại giao lưu văn nghệ dân tộc.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    highlights: ['Phòng nghỉ view nhìn toàn cảnh nương chè', 'Thực đơn đặc sản gà đồi hấp lá trà thơm bùi', 'Trải nghiệm không gian làng quê thanh bình'],
    openingHours: '07:00 - 22:00',
    contact: '0904.555.666',
    tourInfo: 'Dịch vụ lưu trú homestay & cỗ ẩm thực trà',
    hasTour: true
  },
  {
    id: 'spot-ubnd-duong-hoa',
    name: 'Trụ Sở UBND Xã Đường Hoa',
    category: 'admin',
    categoryLabel: 'Hành Chính',
    lat: 21.3654,
    lng: 107.7285,
    isVerifiedCoordinates: true,
    address: 'Thôn Quảng Long, Xã Đường Hoa, TP Quảng Ninh',
    village: 'Thôn Quảng Long',
    description: 'Trung tâm chỉ đạo, điều hành hành chính và tiếp đón thông tin hướng dẫn phát triển du lịch, quảng bá văn hóa và sản phẩm OCOP trà xã Đường Hoa, TP Quảng Ninh.',
    image: ubndDuongHoaMapImage,
    rating: 5.0,
    highlights: ['Trụ sở hành chính xã Đường Hoa', 'Khu vực trưng bày giới thiệu sản phẩm OCOP', 'Bộ phận một cửa & tiếp đón du khách'],
    audioGuide: 'Trụ sở Ủy ban Nhân dân Xã Đường Hoa, TP Quảng Ninh – Trung tâm hành chính, định hướng bảo tồn văn hóa và phát triển kinh tế vùng chè.',
    openingHours: '07:30 - 16:30 (Thứ Hai đến Thứ Sáu)',
    contact: '0203.388.1234',
    website: 'https://duonghoa.quangninh.gov.vn'
  },
  {
    id: 'spot-che-co-thu-pac-sui',
    name: 'Quần Thể Cây Chè Cổ Thụ & Rừng Quế Bản Địa Thôn Pạc Sủi',
    category: 'culture',
    categoryLabel: 'Văn Hóa',
    lat: null,
    lng: null,
    isVerifiedCoordinates: false,
    address: 'Vùng đồi cao Thôn Pạc Sủi, Xã Đường Hoa, TP Quảng Ninh',
    village: 'Thôn Pạc Sủi',
    description: 'Khu vực đồi núi cao lưu giữ những gốc chè Shan Tuyết cổ thụ hàng trăm năm tuổi xen kẽ rừng quế hương thơm ngát của đồng bào Dao. Hiện địa phương đang tiến hành đo đạc GPS thực địa chính xác.',
    image: suongSomTeaHillPhoto,
    rating: 4.7,
    highlights: ['Quần thể chè cổ thụ quý hiếm', 'Rừng quế thơm nồng trên núi cao', 'Hệ sinh thái tự nhiên nguyên sơ'],
    openingHours: 'Cần có hướng dẫn viên địa phương dẫn đường',
    contact: '0203.388.1234 (UBND Xã Đường Hoa)',
    tourInfo: 'Tour Trekking rừng quế & cây chè cổ thụ (Chờ nghiệm thu tuyến)'
  },
  {
    id: 'spot-ben-thuyen-tien-toi',
    name: 'Bến Thuyền & Không Gian Trải Nghiệm Đan Lưới Thôn Tiến Tới',
    category: 'experience',
    categoryLabel: 'Trải Nghiệm',
    lat: null,
    lng: null,
    isVerifiedCoordinates: false,
    address: 'Khu vực bến sông cửa biển, Thôn Tiến Tới, Xã Đường Hoa, TP Quảng Ninh',
    village: 'Thôn Tiến Tới',
    description: 'Không gian sinh hoạt nghề biển truyền thống của ngư dân ven cửa sông xã Đường Hoa, nơi du khách có thể học nghề đan lưới, nghe chuyện đi biển sau Lễ hội Đình Tó. Đang cập nhật tọa độ thực địa chính xác.',
    image: dinhToSunsetPhoto,
    rating: 4.8,
    highlights: ['Trải nghiệm đan lưới cùng bà con ngư dân', 'Bến thuyền ngắm cửa sông thơ mộng', 'Tìm hiểu phong tục đi biển truyền thống'],
    openingHours: '08:00 - 17:00',
    contact: '0977.345.678 (BQL Di tích Đình Tó)'
  }
];

export const DUONG_HOA_ITINERARIES: TravelItinerary[] = [
  {
    id: 'itinerary-van-hoa-tra',
    title: 'Tuyến Khám Phá Văn Hóa & Trà Đường Hoa',
    subtitle: 'Hành trình di sản tâm linh & tinh hoa trà nghệ truyền thống',
    duration: '1 Ngày (07:30 - 17:15)',
    suitableFor: 'Du khách yêu văn hóa bản địa, nhiếp ảnh gia, gia đình',
    transportation: 'Xe ô tô, xe máy hoặc xe đạp dạo đồi chè',
    description: 'Tuyến du lịch trọn vẹn kết nối từ di tích tâm linh Đình Tó miền biển, qua không gian lễ hội Khỏi Kêm huyền bí của người Dao, đến nương chè Đường Hoa bạt ngàn và tự tay làm nghệ nhân sao chè thủ công.',
    stops: [
      {
        spotId: 'spot-dinh-to',
        spotName: 'Di Tích Lịch Sử – Văn Hóa Đình Tó',
        activity: 'Thăm viếng đình cổ, tìm hiểu Nghi lễ Tiễn tàu ra sông và nét văn hóa ngư dân miền biển Đường Hoa',
        estimatedTime: '08:00 - 09:15',
        tip: 'Nên mặc trang phục trang nghiêm khi viếng đình'
      },
      {
        spotId: 'spot-khoi-kem',
        spotName: 'Không Gian Văn Hóa Lễ Hội Khỏi Kêm',
        activity: 'Khám phá văn hóa Dao Thanh Y & Dao Thanh Phán, tìm hiểu nghi lễ Khỏi Kêm – Mở cửa rừng linh thiêng',
        estimatedTime: '09:45 - 11:00',
        tip: 'Có thể thuê trang phục thổ cẩm truyền thống để chụp ảnh lưu niệm'
      },
      {
        spotId: 'spot-doi-che-duong-hoa',
        spotName: 'Vùng Chè Trọng Điểm Xã Đường Hoa',
        activity: 'Dạo bước giữa thung lũng đồi chè xanh ngát, check-in đồi chè mâm xôi, ngắm vẻ đẹp non nước',
        estimatedTime: '11:15 - 12:00',
        tip: 'Buổi trưa nắng dịu, góc chụp nhìn từ triền đồi rất đẹp'
      },
      {
        spotId: 'spot-homestay-green-hills',
        spotName: 'Ẩm Thực Bản Địa & Homestay Sinh Thái Đồi Chè',
        activity: 'Thưởng thức bữa trưa đặc sản: Gà đồi hấp lá chè tươi Đường Hoa, cá suối nướng than hồng, rau rừng',
        estimatedTime: '12:00 - 13:30',
        tip: 'Nghỉ ngơi tại nhà sàn sinh thái ngắm đồi chè'
      },
      {
        spotId: 'spot-xuong-tra-ba-man',
        spotName: 'Điểm Trải Nghiệm Hái & Chế Biến Trà Thủ Công Nghệ Nhân',
        activity: 'Trực tiếp thực hành quy trình hái chè một tôm hai lá, vò chè và đảo chè trên chảo gang củi đỏ rực cùng nghệ nhân',
        estimatedTime: '13:45 - 15:30',
        tip: 'Được đóng gói hộp trà do chính tay mình sao mang về'
      },
      {
        spotId: 'spot-quan-tra-dao',
        spotName: 'Vọng Trà Quán & Đài Ngắm Cảnh Đồi Chè',
        activity: 'Thưởng thức trà đạo thượng hạng, ngắm hoàng hôn buông xuống thung lũng chè Đường Hoa',
        estimatedTime: '15:45 - 16:30',
        tip: 'Thử nếm dòng trà Bạch Mẫu Đơn hoặc Shan Tuyết cổ thụ'
      },
      {
        spotId: 'spot-mua-tra-duong-hoa',
        spotName: 'Điểm Giới Thiệu & Bán Sản Phẩm Trà Đường Hoa OCOP',
        activity: 'Tham quan gian hàng OCOP, chọn mua các hộp quà danh trà đạt chuẩn xuất xứ Đường Hoa làm quà biếu',
        estimatedTime: '16:30 - 17:15',
        tip: 'Có dịch vụ đóng gói hút chân không và gửi hàng toàn quốc'
      }
    ]
  },
  {
    id: 'itinerary-sinh-thai-truc-bai-son',
    title: 'Hành Trình Sinh Thái Đồi Chè & Hồ Trúc Bài Sơn',
    subtitle: 'Thư giãn thiên nhiên non nước và thưởng ngoạn cảnh sắc đầu nguồn',
    duration: 'Nửa Ngày (06:00 - 13:30)',
    suitableFor: 'Nhóm bạn trẻ, cặp đôi, du khách thích thiên nhiên trong lành',
    transportation: 'Ô tô, xe máy',
    description: 'Hành trình kết hợp giữa danh thắng hồ sinh thái Trúc Bài Sơn kỳ vĩ và vẻ đẹp thơ mộng của đồi chè Đường Hoa.',
    stops: [
      {
        spotId: 'spot-doi-che-duong-hoa',
        spotName: 'Vùng Chè Trọng Điểm Xã Đường Hoa',
        activity: 'Đón bình minh và săn sương sớm bồng bềnh trên nương chè Bát Tiên',
        estimatedTime: '06:00 - 08:00',
        tip: 'Thời điểm chụp ảnh lung linh nhất trong ngày'
      },
      {
        spotId: 'spot-ho-truc-bai-son',
        spotName: 'Khu Danh Thắng Sinh Thái Hồ Trúc Bài Sơn',
        activity: 'Du thuyền ngắm cảnh lòng hồ nước trong xanh ngọc bích, tận hưởng không khí rừng nguyên sinh',
        estimatedTime: '08:30 - 10:30',
        tip: 'Mang theo áo khoác mỏng vì ven hồ gió mát'
      },
      {
        spotId: 'spot-quan-tra-dao',
        spotName: 'Vọng Trà Quán & Đài Ngắm Cảnh Đồi Chè',
        activity: 'Nghỉ chân, thưởng trà ấm và bánh quê truyền thống',
        estimatedTime: '10:45 - 11:45',
        tip: 'Thử trà Ô Long Đường Hoa'
      },
      {
        spotId: 'spot-homestay-green-hills',
        spotName: 'Ẩm Thực Bản Địa & Homestay Sinh Thái Đồi Chè',
        activity: 'Ăn trưa mâm cỗ dân dã giữa vườn chè',
        estimatedTime: '12:00 - 13:30',
        tip: 'Món gà đồi hấp lá trà là đặc sản không nên bỏ qua'
      }
    ]
  },
  {
    id: 'itinerary-tron-ven-duong-hoa',
    title: 'Khám Phá Di Sản Biển – Rừng & Vùng Chè (2 Ngày 1 Đêm)',
    subtitle: 'Trải nghiệm văn hóa đa sắc tộc và trọn vẹn hương sắc Đường Hoa',
    duration: '2 Ngày 1 Đêm',
    suitableFor: 'Đoàn du lịch trải nghiệm, công ty, gia đình nghỉ dưỡng cuối tuần',
    transportation: 'Xe du lịch, xe cá nhân',
    description: 'Hành trình dài hơi kết nối văn hóa biển Đình Tó, văn hóa rừng Khỏi Kêm, trải nghiệm làm nông dân hái chè và đêm lửa trại giữa nương chè đại ngàn.',
    stops: [
      {
        spotId: 'spot-ubnd-duong-hoa',
        spotName: 'Trụ Sở UBND Xã Đường Hoa',
        activity: 'Điểm tập kết, xem sa bàn bản đồ du lịch số và nghe giới thiệu tổng quan xã Đường Hoa',
        estimatedTime: 'Ngày 1 - 08:30',
        tip: 'Nhận bản đồ và cẩm nang du lịch'
      },
      {
        spotId: 'spot-dinh-to',
        spotName: 'Di Tích Lịch Sử – Văn Hóa Đình Tó',
        activity: 'Viếng đình, ngắm cửa sông và bến thuyền ngư dân',
        estimatedTime: 'Ngày 1 - 09:30',
        tip: 'Ngắm thủy triều lên'
      },
      {
        spotId: 'spot-homestay-green-hills',
        spotName: 'Ẩm Thực Bản Địa & Homestay Sinh Thái Đồi Chè',
        activity: 'Nhận phòng homestay, ăn trưa ẩm thực đồi chè và nghỉ ngơi',
        estimatedTime: 'Ngày 1 - 12:00',
        tip: 'Check-in phòng view đồi chè'
      },
      {
        spotId: 'spot-xuong-tra-ba-man',
        spotName: 'Điểm Trải Nghiệm Hái & Chế Biến Trà Thủ Công Nghệ Nhân',
        activity: 'Học sao chè chảo gang cùng nghệ nhân bản địa',
        estimatedTime: 'Ngày 1 - 14:30',
        tip: 'Trải nghiệm chân thực và ý nghĩa'
      },
      {
        spotId: 'spot-quan-tra-dao',
        spotName: 'Vọng Trà Quán & Đài Ngắm Cảnh Đồi Chè',
        activity: 'Ngắm hoàng hôn và đốt lửa trại giao lưu văn nghệ dân tộc Dao buổi tối',
        estimatedTime: 'Ngày 1 - 18:00 - 21:00',
        tip: 'Nghe điệu hát Pả Dung, Soóng Cọ'
      },
      {
        spotId: 'spot-doi-che-duong-hoa',
        spotName: 'Vùng Chè Trọng Điểm Xã Đường Hoa',
        activity: 'Đón bình minh, sương sớm ngày mới và chụp ảnh',
        estimatedTime: 'Ngày 2 - 06:30',
        tip: 'Không khí trong lành nhất'
      },
      {
        spotId: 'spot-khoi-kem',
        spotName: 'Không Gian Văn Hóa Lễ Hội Khỏi Kêm',
        activity: 'Tìm hiểu lễ hội Mở cửa rừng và văn hóa Dao Thanh Y',
        estimatedTime: 'Ngày 2 - 08:30',
        tip: 'Trải nghiệm không gian Trúc Bài Sơn'
      },
      {
        spotId: 'spot-ho-truc-bai-son',
        spotName: 'Khu Danh Thắng Sinh Thái Hồ Trúc Bài Sơn',
        activity: 'Du ngoạn hồ nước và ngắm rừng quế đầu nguồn',
        estimatedTime: 'Ngày 2 - 10:30',
        tip: 'Điểm thư giãn tuyệt vời'
      },
      {
        spotId: 'spot-mua-tra-duong-hoa',
        spotName: 'Điểm Giới Thiệu & Bán Sản Phẩm Trà Đường Hoa OCOP',
        activity: 'Mua sắm đặc sản trà và quà lưu niệm OCOP trước khi kết thúc chuyến đi',
        estimatedTime: 'Ngày 2 - 14:00',
        tip: 'Đặc sản trà Bát Tiên và bánh quê Đường Hoa'
      }
    ]
  }
];

export const EXPERIENCE_TOURS: ExperienceTour[] = [
  {
    id: 'tour-artisan-tea',
    title: 'Một Ngày Làm Nghệ Nhân Trà Đường Hoa',
    duration: '1 Ngày (7:30 - 16:30)',
    price: 450000,
    description: 'Hành trình trải nghiệm thực tế từ khi đón ánh bình minh hái búp chè tươi trên đồi chè Đường Hoa đến tự tay nhóm bếp, sao chè chảo gang và đóng gói túi trà lưu niệm mang về.',
    image: teaArtisanTourImage,
    highlights: [
      'Cùng bà con đeo gùi hái búp chè Bát Tiên bình minh',
      'Thực hành quy trình sao chè chảo gang lửa củi với Nghệ nhân',
      'Ăn trưa mâm cỗ đồi chè (Gà đồi hấp lá trà, Cá suối nướng)',
      'Tự làm túi trà handmade mang tên riêng làm quà kỷ niệm'
    ],
    itinerary: [
      { time: '07:30', activity: 'Đón khách tại Trung tâm Du lịch Đường Hoa, dùng trà chào mừng' },
      { time: '08:00', activity: 'Di chuyển ra Đồi Chè Đường Hoa, đeo gùi nón lá hái búp chè sương ban mai' },
      { time: '10:30', activity: 'Về xưởng chè Bà Mẫn, xem nghệ nhân làm héo & diệt men chè' },
      { time: '11:30', activity: 'Ăn trưa mâm cỗ đặc sản Đường Hoa tại Homestay Green Hills' },
      { time: '13:30', activity: 'Trực tiếp thực hành vò chè & đảo chè trên chảo gang củi rực đỏ' },
      { time: '15:30', activity: 'Thưởng thức trà thành phẩm do chính tay mình sao & đóng gói kỷ niệm' }
    ],
    included: ['Hướng dẫn viên địa phương', 'Dụng cụ hái chè (Nón lá, gùi)', 'Bữa ăn trưa mâm cỗ', '01 Hộp trà quà tặng tự tay sao', 'Bảo hiểm du lịch'],
    maxGroupSize: 20
  },
  {
    id: 'tour-khoi-kem-culture',
    title: 'Hành Trình Văn Hóa Khỏi Kêm & Đồi Chè Xanh Mướt',
    duration: '2 Ngày 1 Đêm',
    price: 990000,
    description: 'Hành trình khám phá trọn vẹn văn hóa dân tộc Dao Thanh Y và Thanh Phán tại Khỏi Kêm, săn mây đồi chè, khoác trang phục truyền thống thêu tay, giao lưu văn nghệ bên lửa trại.',
    image: khoiKemTourImage,
    highlights: [
      'Cho thuê & mặc trang phục dân tộc Dao Thanh Y, Thanh Phán chụp ảnh đồi chè',
      'Đốt lửa trại giao lưu làn điệu dân gian & ẩm thực bản địa',
      'Tham gia hội thi làm bánh dày nương & giã bánh truyền thống',
      'Nghỉ đêm nhà sàn Homestay giữa đồi chè mát lành'
    ],
    itinerary: [
      { time: 'Ngày 1 - 14:00', activity: 'Nhận phòng Homestay nhà sàn, thay trang phục dân tộc Dao Thanh Y / Thanh Phán' },
      { time: 'Ngày 1 - 15:30', activity: 'Chụp ảnh đồi chè Khỏi Kêm, tham quan cây chè cổ thụ' },
      { time: 'Ngày 1 - 18:30', activity: 'Tiệc nướng BBQ đồi chè, giao lưu đêm lửa trại & văn nghệ bản địa' },
      { time: 'Ngày 2 - 06:00', activity: 'Săn mây bình minh, tập yoga/dưỡng sinh đồi chè' },
      { time: 'Ngày 2 - 08:00', activity: 'Trải nghiệm giã bánh dày nương & thưởng trà Bát Tiên' },
      { time: 'Ngày 2 - 11:30', activity: 'Ăn trưa & trả phòng, kết thúc hành trình' }
    ],
    included: ['1 đêm nghỉ Homestay nhà sàn', '3 bữa ăn đặc sản', 'Trang phục dân tộc chụp ảnh', 'Đội văn nghệ giao lưu', 'Xe điện di chuyển nội xã'],
    maxGroupSize: 30
  },
  {
    id: 'tour-sea-and-tea',
    title: 'Trải Nghiệm Biển & Trà Đường Hoa (Đình Tó & Đồi Chè)',
    duration: '1 Ngày (8:00 - 17:00)',
    price: 650000,
    description: 'Sự kết hợp độc đáo giữa 2 biểu tượng của Đường Hoa: Đồi chè xanh bát ngát và văn hóa biển đảo linh thiêng tại di tích Đình Tó.',
    image: seaAndTeaTourImage,
    highlights: [
      'Sáng ngắm cảnh & thưởng trà đồi chè xanh mướt',
      'Chiều đi thuyền thăm bến biển Đình Tó & dâng hương cầu an',
      'Thưởng thức tiệc hải sản tươi sống nướng lá trà Đường Hoa',
      'Trải nghiệm chèo sup / ghe bầu dọc bến sông biển'
    ],
    itinerary: [
      { time: '08:00', activity: 'Tham quan Đồi Chè Đường Hoa & chụp ảnh bình minh' },
      { time: '10:00', activity: 'Ghé xưởng trà nghệ nhân thưởng trà Bát Tiên & Ô Long' },
      { time: '12:00', activity: 'Ăn trưa hải sản Đường Hoa tại nhà hàng Bến Đình' },
      { time: '14:00', activity: 'Dâng hương di tích Đình Tó, nghe thuyết minh di sản biển' },
      { time: '15:30', activity: 'Trải nghiệm thuyền ngắm cảnh cửa biển Đường Hoa' },
      { time: '17:00', activity: 'Mua sắm đặc sản chè & hải sản khô mang về' }
    ],
    included: ['Xe đưa đón tham quan', 'Vé thuyền bến biển Đình Tó', 'Bữa ăn hải sản tươi', 'Trà thưởng thức suốt tour'],
    maxGroupSize: 25
  }
];

export const INITIAL_USER_PHOTOS: UserPhoto[] = [
  {
    id: 'photo-0',
    author: 'Đoàn Thanh Niên & Du Khách Đường Hoa',
    title: 'Check-in tạo hình trái tim trên đồi chè Đường Hoa xanh ngắt',
    location: 'Đồi Chè Đường Hoa, Quảng Ninh',
    category: 'tea_hill',
    categoryLabel: 'Đồi Chè Xanh Mướt',
    imageUrl: DUONG_HOA_TEA_HERO_IMAGE,
    description: 'Khoảnh khắc rực rỡ của các bạn trẻ trong màu áo cờ đỏ sao vàng cùng nhau xếp hình trái tim giữa bạt ngàn nương chè xanh mướt của xã Đường Hoa.',
    likes: 388,
    date: '2026-08-15'
  },
  {
    id: 'photo-1',
    author: 'Nguyễn Văn Minh (Hà Nội)',
    title: 'Sương sớm trên đồi chè Đường Hoa',
    location: 'Đồi Chè Thôn 3, Xã Đường Hoa',
    category: 'tea_hill',
    categoryLabel: 'Đồi Chè Xanh Mướt',
    imageUrl: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=1000&q=80',
    description: 'Bình minh ở Đường Hoa quá đỗi bình yên. Đồi chè uốn lượn uốn quanh lớp sương mờ ảo như bức tranh thủy mặc.',
    likes: 124,
    date: '2026-08-01'
  },
  {
    id: 'photo-2',
    author: 'Nhiếp ảnh gia & Bà con Đường Hoa',
    title: 'Sắc màu Lễ Hội Khỏi Kêm Năm 2026 - Xã Đường Hoa',
    location: 'Sân khấu Lễ hội Khỏi Kêm, Xã Đường Hoa',
    category: 'khoi_kem',
    categoryLabel: 'Lễ Hội Khỏi Kêm',
    imageUrl: KHOI_KEM_ACTUAL_STAGE_IMAGE,
    description: 'Sân khấu đại lễ Khỏi Kêm năm 2026 với đồng bào Dao Thanh Y, Dao Thanh Phán trong trang phục truyền thống thêu tay rực rỡ, biểu diễn đạo cụ lá chè xanh trên thảm đỏ trang trọng.',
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
    author: 'Đoàn Rước Lễ & Nhân Dân Thôn Đình Tó',
    title: 'Lễ Rước Kiệu & Rước Biển Đình Tó - Xã Đường Hoa',
    location: 'Trục đường bến Đình Tó, Xã Đường Hoa, Quảng Ninh',
    category: 'dinh_to',
    categoryLabel: 'Lễ Hội Đình Tó',
    imageUrl: DINH_TO_FESTIVAL_IMAGE,
    description: 'Không khí tưng bừng, rực rỡ của lễ rước kiệu hướng về bến biển Đình Tó với thanh niên khiêng kiệu trong trang phục lụa vàng viền đỏ, cờ hội ngũ sắc tung bay và đoàn phụ nữ trong tà áo dài rực rỡ chào đón.',
    likes: 420,
    date: '2026-08-17'
  }
];

export const INITIAL_REVIEWS: Review[] = [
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

export const TEA_BRAND_PILLARS: BrandPillar[] = [
  {
    id: 'pillar-gi',
    iconName: 'ShieldCheck',
    title: 'Bảo Hộ Chỉ Dẫn Địa Lý & Nhãn Hiệu Tập Thể',
    subtitle: 'Khẳng định độc quyền thương hiệu "Chè Đường Hoa"',
    description: 'Xây dựng hồ sơ đăng ký Bảo hộ Chỉ dẫn Địa lý cấp quốc gia, gắn tem chống giả điện tử QR Code kết hợp công nghệ Blockchain trên từng hộp trà để người tiêu dùng dễ dàng xác thực nguồn gốc xuất xứ.',
    keyMetrics: '100% sản phẩm có mã truy xuất số',
    actionPoints: [
      'Đăng ký nhãn hiệu tập thể "Chè Đường Hoa" tại Cục Sở Hữu Trí Tuệ',
      'Cấp mã định danh vùng trồng (Crop ID) cho từng nương chè tại 8 thôn trong xã',
      'Tích hợp tem điện tử chống hàng giả và nhật ký canh tác số'
    ]
  },
  {
    id: 'pillar-ocop',
    iconName: 'Award',
    title: 'Chuẩn Hóa OCOP 4 Sao Lên 5 Sao Quốc Gia',
    subtitle: 'Nâng chuẩn quy trình canh tác và an toàn thực phẩm toàn diện',
    description: 'Chuyển đổi toàn bộ vùng nguyên liệu sang tiêu chuẩn VietGAP và GlobalGAP hữu cơ Organic, kiểm soát nghiêm ngặt dư lượng bảo vệ thực vật, hướng tới thị trường quà tặng cao cấp và xuất khẩu.',
    keyMetrics: 'OCOP 4 sao định hướng 5 sao',
    actionPoints: [
      'Áp dụng phân bón hữu cơ vi sinh và chế phẩm sinh học tự nhiên',
      'Định kỳ kiểm nghiệm 64 chỉ tiêu an toàn thực phẩm theo chuẩn châu Âu',
      'Đăng ký chứng nhận hữu cơ quốc tế USDA & EU Organic'
    ]
  },
  {
    id: 'pillar-identity',
    iconName: 'Sparkles',
    title: 'Bộ Nhận Diện Đậm Sắc Màu Văn Hóa Bản Địa',
    subtitle: 'Giao thoa nghệ thuật truyền thống Dao Thanh Y & thiết kế đương đại',
    description: 'Mẫu mã bao bì được thiết kế tinh tế với họa tiết thêu tay trang phục Dao Thanh Y, Dao Thanh Phán và hình tượng đồi chè Đường Hoa xanh mướt, chất liệu giấy mộc thân thiện môi trường, tạo ấn tượng sang trọng.',
    keyMetrics: 'Bộ nhận diện 3 dòng sản phẩm',
    actionPoints: [
      'Bao bì cao cấp từ tre ép và giấy khao tái chế bảo vệ môi trường',
      'Kèm thiệp nghệ thuật kể câu chuyện làng chè 40 năm & Lễ hội Khỏi Kêm',
      'Hộp quà tặng Ngoại giao văn hóa và Du lịch tỉnh Quảng Ninh'
    ]
  },
  {
    id: 'pillar-deep-processing',
    iconName: 'Cpu',
    title: 'Đa Dạng Hóa Sản Phẩm & Chế Biến Sâu',
    subtitle: 'Gia tăng giá trị gấp 5 - 10 lần so với chè búp thô truyền thống',
    description: 'Đầu tư công nghệ sấy thăng hoa, chiết xuất hợp chất sinh học polyphenol, EGCG, sản xuất bột Matcha siêu mịn, trà hòa tan thảo mộc và nước trà ủ men Kombucha phục vụ phong cách sống hiện đại.',
    keyMetrics: 'Tăng giá trị chuỗi +400%',
    actionPoints: [
      'Phát triển dòng Bột Matcha Đường Hoa đạt độ mịn Nano',
      'Nghiên cứu viên nén tinh chất trà dưỡng sinh EGCG chống oxy hóa',
      'Liên kết sản xuất trà túi lọc Tam Giác Kim Tự Tháp tiện lợi'
    ]
  }
];

export const TEA_VALUE_CHAIN: ValueChainStep[] = [
  {
    step: 1,
    title: 'Chọn Giống & Thổ Nhưỡng Đồi Feralit',
    standard: 'Giống chè F1 Bát Tiên, Shan Tuyết & Phúc Vân Tiên',
    detail: 'Trồng trên nền đất đỏ vàng giàu khoáng chất ở độ cao 150m - 350m, khí hậu biển ôn hòa quanh năm nuôi dưỡng búp chè mọng sương.',
    impact: 'Tạo hương vị cốm non & hậu vị ngọt sâu đặc trưng'
  },
  {
    step: 2,
    title: 'Canh Tác Hữu Cơ & Nhật Ký Số IoT',
    standard: 'Tiêu chuẩn VietGAP - 100% hữu cơ sinh học',
    detail: '680+ hộ nông dân liên kết trong Hợp tác xã, sử dụng nước suối ngầm tự nhiên, bón phân ủ vi sinh và ghi chép nhật ký nông vụ số hóa.',
    impact: 'Đảm bảo búp chè tươi sạch 100% không tồn dư hóa chất'
  },
  {
    step: 3,
    title: 'Thu Hái Tiêu Chuẩn "1 Tôm 2 Lá" Sáng Sớm',
    standard: 'Thu hái thủ công từ 5h00 - 8h30 sáng',
    detail: 'Nghệ nhân dùng tay hái từng búp non ngậm sương mai, đựng bằng gùi tre thông thoáng tránh dập nát lá chè.',
    impact: 'Giữ trọn hàm lượng theanine và tinh dầu thơm tự nhiên'
  },
  {
    step: 4,
    title: 'Sao Diệt Men Chảo Gang & Sấy Tinh',
    standard: 'Bí quyết 40 năm nghệ nhân Đường Hoa',
    detail: 'Đảo chè trên chảo gang đun củi ở nhiệt độ 280°C - 300°C diệt men chuẩn xác, vò xoăn cánh tôm và sấy kiệt hương bùi cốm.',
    impact: 'Nước trà xanh trong vàng mật, hương thơm bền 6-8 tuần trà'
  },
  {
    step: 5,
    title: 'Đóng Gói Hút Chân Không & Tem QR Blockchain',
    standard: 'Phòng sạch chuẩn ISO 22000 & HACCP',
    detail: 'Đóng gói màng nhôm bảo vệ vi sinh, in mã QR cá thể hóa từng lô hàng để khách hàng quét kiểm tra lịch sử thu hoạch và nông hộ.',
    impact: 'Bảo quản hương thơm nguyên bản 24 tháng, minh bạch 100%'
  }
];

export const INVESTMENT_PROJECTS: InvestmentProject[] = [
  {
    id: 'inv-factory',
    title: 'Tổ Hợp Nhà Máy Chế Biến Sâu & Chiết Xuất Trà Công Nghệ Cao Đường Hoa',
    category: 'processing',
    categoryLabel: 'Chế Biến Sâu',
    estimatedCapital: '85 - 120 Tỷ VNĐ',
    capitalNumber: 100,
    landArea: '2.8 Hécta (Đã quy hoạch đất sạch CN)',
    location: 'Cụm Công nghiệp - Nông nghiệp Xã Đường Hoa, Tỉnh Quảng Ninh',
    status: 'calling',
    statusLabel: 'Đang kêu gọi đầu tư trọng điểm',
    summary: 'Xây dựng nhà máy chế biến trà tự động hóa theo chuẩn GMP/ISO 22000, bao gồm dây chuyền sấy thăng hoa, sản xuất Matcha Nano, chiết xuất tinh chất Polyphenol/EGCG và trà hòa tan đóng lon sinh thái.',
    highlights: [
      'Công suất thiết kế: 1.800 tấn sản phẩm cao cấp/năm',
      'Được bao tiêu nguồn nguyên liệu 350ha chè hiện hữu của Đường Hoa',
      'Kết nối trực tiếp trục đường kết nối Quốc lộ 18 và Cao tốc Vân Đồn - Móng Cái',
      'Tiếp cận thị trường xuất khẩu Trung Quốc, Nhật Bản, Hàn Quốc & EU'
    ],
    incentives: [
      'Thuế TNDN ưu đãi 10% trong 15 năm (Miễn 4 năm đầu, giảm 50% trong 9 năm tiếp theo)',
      'Miễn tiền thuê đất 15 năm kể từ ngày đi vào hoạt động',
      'Hỗ trợ 50% kinh phí chuyển giao công nghệ mới (tối đa 5 tỷ VNĐ từ ngân sách khuyến công)'
    ],
    contactPerson: 'Ban Xúc Tiến Đầu Tư Xã Đường Hoa - 0203.388.1234',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=80',
    roiEstimate: '18.5% / năm (Hoàn vốn 5.5 năm)'
  },
  {
    id: 'inv-ecolodge',
    title: 'Khu Nghỉ Dưỡng Sinh Thái Trà Đạo & Glamping Đồi Chè Mâm Xôi Đường Hoa',
    category: 'ecotourism',
    categoryLabel: 'Du Lịch Sinh Thái',
    estimatedCapital: '60 - 95 Tỷ VNĐ',
    capitalNumber: 75,
    landArea: '14.5 Hécta (Đồi chè + Mặt nước hồ sinh thái)',
    location: 'Khu vực Đồi chè Thôn 1 & Thôn 2, Xã Đường Hoa',
    status: 'calling',
    statusLabel: 'Dự án ưu tiên phát triển du lịch',
    summary: 'Tổ hợp nghỉ dưỡng cao cấp kết hợp nông nghiệp trải nghiệm: 35 căn Bungalow mái lá ven đồi chè, khu tắm khoáng nóng spa lá trà thảo dược Dao Thanh Y, nhà trà đạo thiền định, khu cắm trại Glamping săn mây.',
    highlights: [
      'Vị trí cảnh quan đồi chè uốn lượn đẹp nhất miền Đông Quảng Ninh',
      'Tích hợp tour hái trà, lễ hội Khỏi Kêm, câu cá giải trí và ẩm thực đồi chè',
      'Nằm trong quy hoạch hành lang du lịch trải nghiệm - sinh thái miền Đông',
      'Thời gian khai thác 4 mùa quanh năm'
    ],
    incentives: [
      'Miễn tiền thuê đất trong thời gian thi công + 11 năm đầu vận hành',
      'Hỗ trợ 100% chi phí đấu nối điện, nước, hạ tầng giao thông đến ranh giới dự án',
      'Hỗ trợ quảng bá trong các chiến dịch xúc tiến du lịch trọng điểm của Tỉnh'
    ],
    contactPerson: 'UBND Xã Đường Hoa & Ban Quản Lý Du Lịch',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80',
    roiEstimate: '21.2% / năm (Hoàn vốn 4.8 năm)'
  },
  {
    id: 'inv-organic-iot',
    title: 'Dự Án Nông Nghiệp Thông Minh 4.0 & Vùng Trồng Chè Hữu Cơ 150 Hécta',
    category: 'organic_farm',
    categoryLabel: 'Nông Nghiệp 4.0',
    estimatedCapital: '25 - 40 Tỷ VNĐ',
    capitalNumber: 32,
    landArea: '150 Hécta (Hợp tác liên kết cùng HTX và nông hộ)',
    location: 'Các cánh đồng chè tập trung Xã Đường Hoa',
    status: 'calling',
    statusLabel: 'Kêu gọi đối tác liên kết chuỗi',
    summary: 'Ứng dụng công nghệ Internet of Things (IoT) vào giám sát thổ nhưỡng, độ ẩm, dinh dưỡng đất; hệ thống tưới phun sương tự động tiết kiệm nước, máy bay không người lái (Drone) phun vi sinh và camera AI phát hiện sâu bệnh.',
    highlights: [
      'Tăng năng suất chè búp tươi thêm 30 - 35%',
      'Cắt giảm 40% chi phí nhân công tưới tiêu và chăm sóc',
      'Sở hữu vùng nguyên liệu đạt chuẩn Organic xuất khẩu sang thị trường khó tính',
      'Cộng đồng 680 hộ nông dân giàu kinh nghiệm nhiệt tình hợp tác'
    ],
    incentives: [
      'Hỗ trợ 100 triệu đồng/ha khi chuyển đổi sang trồng chè hữu cơ chứng nhận quốc tế',
      'Hỗ trợ lãi suất vay ngân hàng thương mại 3 năm đầu cho mua sắm thiết bị nông nghiệp thông minh',
      'Được chính quyền địa phương bảo lãnh hợp đồng liên kết bao tiêu bền vững'
    ],
    contactPerson: 'Hợp Tác Xã Nông Nghiệp Chè Xã Đường Hoa',
    image: 'https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?auto=format&fit=crop&w=1000&q=80',
    roiEstimate: '24.0% / năm (Hoàn vốn 3.5 năm)'
  },
  {
    id: 'inv-logistics',
    title: 'Trung Tâm Logistics & Sàn Đấu Giá Nông Sản OCOP Vùng Đông Bắc',
    category: 'logistics',
    categoryLabel: 'Logistics & Thương Mại',
    estimatedCapital: '35 - 55 Tỷ VNĐ',
    capitalNumber: 45,
    landArea: '3.2 Hécta',
    location: 'Nút giao kết nối Tỉnh lộ 340 & Quốc lộ 18, Xã Đường Hoa',
    status: 'planning',
    statusLabel: 'Quy hoạch quỹ đất hoàn tất',
    summary: 'Hệ thống kho lạnh thông minh bảo quản chè và nông sản OCOP tiêu chuẩn cao, trung tâm phân loại đóng gói xuất khẩu, sàn đấu giá các lô trà cổ thụ danh tiếng và showroom trải nghiệm sản phẩm số.',
    highlights: [
      'Cách Cửa khẩu Quốc tế Móng Cái 42 km (35 phút xe tải cao tốc)',
      'Cách Cảng biển Quốc tế Vạn Ninh 18 km',
      'Điểm trung chuyển nông sản cho toàn vùng Đông Bắc Quảng Ninh',
      'Tích hợp nền tảng TMĐT nông sản xuất khẩu'
    ],
    incentives: [
      'Ưu đãi thuế TNDN 10% trong 15 năm',
      'Giảm 50% tiền thuê đất trong 10 năm đầu hoạt động',
      'Chính quyền hỗ trợ đào tạo nguồn nhân lực logistics tại chỗ'
    ],
    contactPerson: 'Ban Xúc Tiến Đầu Tư & Phát Triển Xã Đường Hoa',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
    roiEstimate: '17.8% / năm (Hoàn vốn 5.8 năm)'
  }
];

export const INVESTOR_INCENTIVES_SUMMARY = [
  {
    title: 'Thuế Thu Nhập Doanh Nghiệp (TNDN)',
    highlight: '10% trong 15 năm',
    detail: 'Áp dụng thuế suất 10% trong suốt 15 năm; Miễn thuế 4 năm đầu và giảm 50% số thuế phải nộp trong 9 năm tiếp theo cho các dự án nông nghiệp công nghệ cao và chế biến sâu.'
  },
  {
    title: 'Miễn Tiền Thuê Đất & Mặt Bằng',
    highlight: 'Miễn từ 11 đến 15 năm',
    detail: 'Miễn toàn bộ tiền thuê đất trong thời gian thi công xây dựng dự án (tối đa 3 năm) và tiếp tục miễn từ 11 đến 15 năm kể từ khi dự án đi vào hoạt động sản xuất kinh doanh.'
  },
  {
    title: 'Hỗ Trợ Chuyển Giao Công Nghệ & Khuyến Nông',
    highlight: 'Hỗ trợ đến 5 Tỷ VNĐ',
    detail: 'Ngân sách tỉnh Quảng Ninh hỗ trợ 50% chi phí mua bản quyền công nghệ, dây chuyền máy móc hiện đại và kinh phí cấp chứng nhận VietGAP, GlobalGAP, Organic.'
  },
  {
    title: 'Cơ Chế "Một Cửa" Đồng Hành Cùng Doanh Nghiệp',
    highlight: 'Cam kết bàn giao đất sạch',
    detail: 'UBND Xã Đường Hoa thành lập Tổ hỗ trợ chuyên trách: giải quyết thủ tục đầu tư nhanh chóng, bàn giao mặt bằng sạch 100% đúng tiến độ cam kết.'
  }
];

export const INVESTOR_STATISTICS = {
  totalTeaArea: 'Hơn 350 Hécta',
  freshTeaYield: '3.200+ Tấn/năm',
  farmerHouseholds: '680+ Nông hộ',
  mongCaiBorderDistance: '42 km (35 phút)',
  deepWaterPortDistance: '18 km (Cảng biển Vạn Ninh)',
  highwayDistance: '5 km (Nút giao cao tốc Vân Đồn - Móng Cái)'
};

export const DEFAULT_USER_PHOTOS: UserPhoto[] = [
  {
    id: 'photo-1',
    author: 'Nguyễn Thị Mai (Hà Nội)',
    title: 'Sương sớm trên đồi chè Đường Hoa',
    location: 'Đồi chè, Thôn Đường Hoa Cương',
    category: 'tea_hill',
    categoryLabel: '🍃 Đồi Chè Xanh',
    imageUrl: suongSomTeaHillPhoto,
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
    categoryLabel: '⛩️ Lễ Hội Khỏi Kêm',
    imageUrl: daoPerformancePhoto,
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
    categoryLabel: '🍵 Lễ Hội Trà',
    imageUrl: teaRoastingContestPhoto,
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
    categoryLabel: '⚓ Lễ Hội Đình Tó',
    imageUrl: dinhToSunsetPhoto,
    description: 'Màu hoàng hôn trên biển Đường Hoa hòa cùng tiếng chuông đình Tó tạo cảm giác thư thái lạ kỳ.',
    likes: 112,
    date: '2026-08-05'
  }
];


