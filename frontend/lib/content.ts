import { pic } from "./pictures";

export const SITE = {
  name: "Ktiu Studio",
  slogan: "Uy Tín Tạo Nên Thương Hiệu",
  phone: "0909022545",
  phoneDisplay: "0909 022 545",
  phone2: "0933822266",
  phone2Display: "0933 822 266",
  facebook: "https://facebook.com/KtiuStudio",
  zalo: "https://zalo.me/0909022545",
  instagram: "https://instagram.com/ktiustudio",
  tiktok: "https://tiktok.com/@ktiustudio",
  maps: "https://maps.app.goo.gl/LvexgbVyfxk7YHMy6",
  city: "Hồ Chí Minh",
  branches: [
    { name: "TP. Hồ Chí Minh", address: "152–154–156 Hồ Văn Huê, P. Đức Nhuận (Phú Nhuận cũ)", link: "https://maps.app.goo.gl/LvexgbVyfxk7YHMy6", embed: "https://maps.google.com/maps?q=10.80323,106.67696&z=17&hl=vi&output=embed" },
    { name: "Cần Thơ", address: "131 Đường 3/2, P. Hưng Lợi, Q. Ninh Kiều", link: "https://www.google.com/maps/search/?api=1&query=131+%C4%90%C6%B0%E1%BB%9Dng+3%2F2%2C+H%C6%B0ng+L%E1%BB%A3i%2C+Ninh+Ki%E1%BB%81u%2C+C%E1%BA%A7n+Th%C6%A1", embed: "https://maps.google.com/maps?q=131+%C4%90%C6%B0%E1%BB%9Dng+3%2F2%2C+H%C6%B0ng+L%E1%BB%A3i%2C+Ninh+Ki%E1%BB%81u%2C+C%E1%BA%A7n+Th%C6%A1&z=16&hl=vi&output=embed" },
  ],
  hours: "Mở cửa hàng ngày — đến 21:00",
};

export const SERVICES = [
  { name: "Chụp ảnh cưới Prewedding", desc: "Bộ ảnh mang đậm dấu ấn riêng của hai bạn, từ concept Hàn Quốc tối giản tại studio đến ngoại cảnh Sài Gòn, Đà Lạt, Phan Rang, Hồ Cốc và phim trường Cần Thơ.", image: "/images/trai-nghiem/pre-wedding.jpg" },
  { name: "Cho thuê váy cưới cao cấp", desc: "Váy được may tại xưởng áo cưới riêng của studio, đa dạng từ xòe ren, voan nhiều lớp đến ôm đính kết, thử váy theo lịch hẹn để chọn được chiếc váy vừa vặn nhất.", image: "/images/trai-nghiem/vay-cuoi.jpg" },
  { name: "Trang điểm cô dâu", desc: "Phong cách Hàn Quốc trong trẻo và sang trọng: lớp nền mỏng mịn, căng bóng tự nhiên, thiết kế riêng theo gương mặt để tôn lên nét đẹp vốn có của cô dâu.", image: "/images/trai-nghiem/trang=diem.jpg" },
  { name: "Phóng sự cưới & chụp lễ", desc: "Ekip nhiếp ảnh ghi lại trọn vẹn nghi lễ và những cảm xúc thật nhất trong ngày cưới, để bạn sống lại từng khoảnh khắc mỗi khi xem ảnh.", image: "/images/trai-nghiem/phong-su-cuoi.jpg" },
  { name: "Album cưới cao cấp", desc: "Album chọn lọc kỹ lưỡng, đặt trong hộp đen sang trọng in logo KTIU — món quà lưu giữ kỷ niệm để bạn trao truyền lâu dài.", image: "/images/trai-nghiem/album-cuoi.jpg" },
];

// 20 mẫu váy: [số ảnh, mô tả kiểu dáng]
export const DRESSES = ([
  [6, "Tay ren · cổ cao"], [7, "Cúp ngực · xòe"], [8, "Xếp ly chéo"], [9, "Ren · cổ cao"], [10, "Tay dài · ren"],
  [11, "Cúp ngực · xếp chéo"], [21, "Xòe lụa"], [22, "Xòe lụa"], [23, "Xòe lụa"], [24, "Xòe lụa"],
  [35, "Xòe đuôi dài"], [36, "Xòe đuôi dài"], [37, "Xòe đuôi dài"], [38, "Xòe đuôi dài"], [39, "Lệch ngực · xòe"],
  [59, "Chi tiết nơ eo"], [60, "Chi tiết nơ eo"], [61, "Hai dây · nơ eo"], [62, "Hai dây · nơ eo"], [63, "Hai dây · nơ eo"],
] as [number, string][]).map(([n, tag]) => ({ name: tag, tag: "Váy cưới cao cấp · Ktiu Studio", image: pic(n) }));

export const PACKAGES = [
  { no: "01", name: "Prewedding", items: ["Chụp tại studio hoặc ngoại cảnh", "Váy & makeup cho buổi chụp", "Concept, đạo cụ tư vấn riêng"] },
  { no: "02", name: "Trọn gói", featured: true, items: ["Ảnh, váy cưới, makeup, phóng sự", "Concept → trang phục → thành phẩm", "Album cao cấp hộp đen in logo"] },
  { no: "03", name: "Ngày cưới", items: ["Phóng sự cưới & chụp lễ", "Trang điểm cô dâu", "Thuê váy cưới cao cấp"] },
] as { no: string; name: string; featured?: boolean; items: string[] }[];

export const NAV = [
  { href: "#dich-vu", label: "Dịch vụ" },
  { href: "#bo-suu-tap", label: "Bộ sưu tập" },
  { href: "#vay-cuoi", label: "Váy cưới" },
  { href: "#goi-dich-vu", label: "Gói dịch vụ" },
  { href: "#dat-lich", label: "Liên hệ" },
];

// COLLECTION: mỗi bộ = 1 ảnh lớn (ảnh đầu) + tối đa 3 ảnh phụ; nếu có hơn 4 ảnh, ô phụ cuối hiện "+N".
// photos = số ảnh trong lib/pictures.ts. Hiện đang dùng ảnh có sẵn làm dữ liệu tạm — thay bằng collection thật sau.
export const COLLECTIONS: { tag: string; photos: number[]; cta: string; href: string }[] = [
  { tag: "Prewedding", photos: [5, 46, 16, 30, 70, 85], cta: "Xem collection", href: "#dat-lich" },
  { tag: "Váy cưới", photos: [21, 22, 35, 36], cta: "Xem collection", href: "#dat-lich" },
  { tag: "Trang điểm cô dâu", photos: [41, 42, 43, 44, 45, 47, 48], cta: "Xem collection", href: "#dat-lich" },
];

// Mục "Về chúng tôi". STATS: lưới 2x2 bên phải bản đồ chi nhánh. SOCIAL: dải mạng xã hội bên dưới.
// decimals = số chữ số thập phân khi đếm.
type Stat = { value: number; decimals?: number; suffix?: string; label: string; desc: string };
export const STATS: Stat[] = [
  { value: 3000, suffix: "+", label: "Khách hàng tin tưởng", desc: "Hàng nghìn cặp đôi đã chọn Ktiu Studio cho ngày trọng đại của mình." },
  { value: 10, suffix: "+", label: "Năm trong ngành cưới", desc: "Theo đuổi vẻ đẹp tinh giản, sang trọng và vượt thời gian." },
  { value: 5, decimals: 1, suffix: "★", label: "Đánh giá trên Facebook", desc: "Hơn 1.000 lượt đánh giá từ khách hàng thật." },
  { value: 1, suffix: "M+", label: "Lượt thích TikTok", desc: "Những khoảnh khắc cưới thật được yêu thích." },
];
export const SOCIAL: Stat[] = [
  { value: 101, suffix: "K", label: "Facebook", desc: "người theo dõi" },
  { value: 68.7, decimals: 1, suffix: "K", label: "TikTok", desc: "người theo dõi" },
];
