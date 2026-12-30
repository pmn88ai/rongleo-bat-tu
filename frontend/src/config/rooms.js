/**
 * Cấu hình 2 nhóm đường vào: Đi dạo chùa và Tra cứu.
 * Mỗi mục tra cứu dùng một ảnh nền + màu nhấn riêng, lấy từ public/images/chua/ (11 ảnh có sẵn).
 */

export const TEMPLE_LINKS = [
    { id: 'chua', path: '/chua', label: 'VÀO CHÙA', shortLabel: 'Chùa', icon: '🏮' },
    { id: 'chanhdien', path: '/chanh-dien', label: 'CHÁNH ĐIỆN', shortLabel: 'Chánh Điện', icon: '🛕' },
    { id: 'vuontinhtam', path: '/vuon-tinh-tam', label: 'VƯỜN TỊNH TÂM', shortLabel: 'Vườn', icon: '🍃' },
    { id: 'tangkinhcac', path: '/dientich', label: 'TÀNG KINH CÁC', shortLabel: 'Tàng Kinh', icon: '📚' }
];

export const ROOM_GROUPS = [
    { id: 'la-so-menh', label: 'Lá số & Mệnh', icon: '🎴' },
    { id: 'van-ngay', label: 'Vận & Ngày', icon: '📅' },
    { id: 'hoi-que', label: 'Hỏi & Quẻ', icon: '🔮' }
];

export const getRoomsByGroup = (groupId) => ROOMS.filter((room) => room.group === groupId);

export const ROOMS = [
    {
        id: 'tongquan',
        path: '/tong-quan',
        group: 'la-so-menh',
        label: 'DỄ HIỂU',
        title: 'Giảng Lá Số',
        icon: '💬',
        image: '/images/chua/dien-bat-tu.jpg',
        accent: '#fbbf24',
        glow: 'rgba(251, 191, 36, 0.28)',
        desc: 'Giảng lá số bằng tiếng thường: tiền bạc, gia đình, hậu vận.'
    },
    {
        id: 'laso',
        path: '/laso',
        group: 'la-so-menh',
        label: 'LÁ SỐ',
        title: 'Điện Bát Tự',
        icon: '🎨',
        image: '/images/chua/dien-bat-tu.jpg',
        accent: '#fbbf24',
        glow: 'rgba(251, 191, 36, 0.28)',
        desc: 'Lá số Tứ Trụ, ngũ hành và luận giải chuyên sâu.'
    },
    {
        id: 'phantich',
        path: '/phantich',
        group: 'la-so-menh',
        label: 'PHÂN TÍCH',
        title: 'Điện Tính Cách',
        icon: '⚙️',
        image: '/images/chua/dien-tu-vi.jpg',
        accent: '#c084fc',
        glow: 'rgba(192, 132, 252, 0.28)',
        desc: 'Phân tích ma trận tính cách, điểm mạnh và điểm yếu.'
    },
    {
        id: 'vanhan',
        path: '/vanhan',
        group: 'van-ngay',
        label: 'VẬN HẠN',
        title: 'Quầy Vận Hạn',
        icon: '📈',
        image: '/images/chua/quay-van-hom-nay.jpg',
        accent: '#fb923c',
        glow: 'rgba(251, 146, 60, 0.28)',
        desc: 'Xem đại vận, lưu niên và các mốc thời vận.'
    },
    {
        id: 'xemngay',
        path: '/xemngay',
        group: 'van-ngay',
        label: 'XEM NGÀY',
        title: 'Quầy Xem Ngày',
        icon: '📅',
        image: '/images/chua/quay-xem-ngay.jpg',
        accent: '#4ade80',
        glow: 'rgba(74, 222, 128, 0.28)',
        desc: 'Hai chế độ: Kiểm ngày (xem tốt/xấu một ngày) và Tìm ngày tốt (lọc ngày lành, giờ tốt).'
    },
    {
        id: 'than-so-hoc',
        path: '/than-so-hoc',
        group: 'la-so-menh',
        label: 'THẦN SỐ HỌC',
        title: 'Điện Thần Số',
        icon: '🔢',
        image: '/images/chua/chanh-dien.jpg',
        accent: '#f59e0b',
        glow: 'rgba(245, 158, 11, 0.28)',
        desc: 'Số đường đời, sứ mệnh, linh hồn, nhân cách theo hệ Pythagore.'
    },
    {
        id: 'tuvan',
        path: '/tuvan',
        group: 'hoi-que',
        label: 'TƯ VẤN',
        title: 'Phòng Hỏi Thầy',
        icon: '💬',
        image: '/images/chua/phong-hoi-thay.jpg',
        accent: '#e2c044',
        glow: 'rgba(226, 192, 68, 0.28)',
        desc: 'Đặt câu hỏi riêng, được thầy luận giải chi tiết.'
    },
    {
        id: 'duyenso',
        path: '/duyenso',
        group: 'hoi-que',
        label: 'DUYÊN SỐ',
        title: 'Quầy Tình Duyên',
        icon: '🎎',
        image: '/images/chua/quay-tinh-duyen.jpg',
        accent: '#f472b6',
        glow: 'rgba(244, 114, 182, 0.28)',
        desc: 'So duyên hai người, xem hợp hay không hợp.'
    },
    {
        id: 'xinque',
        path: '/xinque',
        group: 'hoi-que',
        label: 'GIEO QUẺ',
        title: 'Quầy Xin Quẻ',
        icon: '🎴',
        image: '/images/chua/quay-xin-que.jpg',
        accent: '#60a5fa',
        glow: 'rgba(96, 165, 250, 0.28)',
        desc: 'Gieo quẻ, hỏi một việc đang băn khoăn.'
    },
    {
        id: 'tarot',
        path: '/tarot',
        group: 'hoi-que',
        label: 'TAROT',
        title: 'Quầy Tarot',
        icon: '✦',
        image: '/images/tarot/major_01_magician.jpg',
        bgPosition: 'center 12%',
        accent: '#c084fc',
        glow: 'rgba(192, 132, 252, 0.28)',
        desc: 'Rút 1 lá hoặc trải 3 lá Quá khứ — Hiện tại — Tương lai.'
    },
    {
        id: 'tuviphuongtay',
        path: '/tuviphuongtay',
        group: 'la-so-menh',
        label: 'TỬ VI TÂY',
        title: 'Vườn Tịnh Tâm',
        icon: '⭐',
        image: '/images/chua/vuon-tinh-tam.jpg',
        accent: '#38bdf8',
        glow: 'rgba(56, 189, 248, 0.28)',
        desc: 'Sun / Moon / Rising theo ngày giờ sinh.'
    },
    {
        id: 'van-hom-nay',
        path: '/van-hom-nay',
        group: 'van-ngay',
        label: 'VẬN HÔM NAY',
        title: 'Cổng Chùa',
        icon: '☀️',
        image: '/images/chua/nen-cong-chua.jpg',
        accent: '#fb7185',
        glow: 'rgba(251, 113, 133, 0.28)',
        desc: 'Vận may, việc nên và nên tránh trong ngày.'
    }
];

export const getRoomByPath = (pathname) => {
    if (!pathname) return null;
    return ROOMS.find((room) => pathname === room.path || pathname.startsWith(`${room.path}/`)) || null;
};

export const PATH_TITLES = {
    '/': 'Trang Chủ',
    '/ho-so-menh': 'Hồ sơ mệnh',
    '/tra-cuu': 'Tra cứu'
};
