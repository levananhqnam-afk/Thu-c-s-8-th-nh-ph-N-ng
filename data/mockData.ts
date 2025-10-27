import type { NewsArticle, VideoItem, Announcement, FormItem, User } from '../types';

// Dữ liệu người dùng giả lập cho chức năng đăng nhập
export const mockUser: User = {
  taxId: '1234567890',
  name: 'Nguyễn Văn A',
  notificationPreferences: {
    email: true,
    sms: false,
  }
};

// Mật khẩu giả lập, không lưu cùng đối tượng user
export const mockUserAuth = {
    taxId: '1234567890',
    password: 'password123',
};


export const mockNews: NewsArticle[] = [
  {
    id: 1,
    title: 'Thông báo thời hạn nộp hồ sơ quyết toán thuế 2025',
    category: 'Chính sách thuế',
    summary: 'Tổng cục Thuế thông báo về thời hạn nộp hồ sơ quyết toán thuế TNDN và TNCN năm 2025, yêu cầu các doanh nghiệp và cá nhân thực hiện đúng hạn.',
    content: 'Chi tiết nội dung về thời hạn và các lưu ý quan trọng khi nộp hồ sơ quyết toán thuế năm 2025. Người nộp thuế cần chuẩn bị đầy đủ chứng từ và kê khai chính xác để tránh các sai sót không đáng có.',
    date: '20/07/2024',
    imageUrl: 'https://picsum.photos/seed/tax2025/600/400',
    attachment: '/path/to/cong-van-quyet-toan-2025.pdf',
  },
  {
    id: 2,
    title: 'Hóa đơn điện tử: Những điều cần biết khi chuyển đổi',
    category: 'Hỗ trợ người nộp thuế',
    summary: 'Hướng dẫn chi tiết cho các doanh nghiệp và hộ kinh doanh về quy trình chuyển đổi sang sử dụng hóa đơn điện tử theo quy định mới.',
    content: 'Bài viết cung cấp thông tin về lợi ích, quy trình đăng ký, và cách sử dụng hóa đơn điện tử. Giải đáp các thắc mắc thường gặp trong quá trình triển khai.',
    date: '15/07/2024',
    imageUrl: 'https://picsum.photos/seed/invoice/600/400',
  },
  {
    id: 3,
    title: 'Câu chuyện về người cán bộ thuế tận tụy',
    category: 'Câu chuyện ngành thuế',
    summary: 'Ghi nhận về anh Nguyễn Văn A, cán bộ Thuế cơ sở 8, với những đóng góp thầm lặng trong công tác hỗ trợ người nộp thuế tại địa bàn.',
    content: 'Anh A đã không quản ngại khó khăn, luôn nhiệt tình hướng dẫn, giải đáp thắc mắc cho người dân, góp phần xây dựng hình ảnh đẹp của ngành thuế trong lòng nhân dân.',
    date: '10/07/2024',
    imageUrl: 'https://picsum.photos/seed/story/600/400',
  },
];

export const mockVideos: VideoItem[] = [
  {
    id: 1,
    title: 'Hướng dẫn nộp tờ khai thuế GTGT trên eTax Mobile',
    description: 'Video hướng dẫn chi tiết các bước nộp tờ khai thuế Giá trị gia tăng cho hộ kinh doanh cá thể qua ứng dụng eTax Mobile.',
    youtubeId: 'dQw4w9WgXcQ', // Placeholder video ID
  },
  {
    id: 2,
    title: 'Phổ biến chính sách miễn, giảm thuế mới nhất',
    description: 'Cập nhật các chính sách miễn, giảm thuế mới được ban hành, áp dụng cho các đối tượng bị ảnh hưởng bởi dịch bệnh và khó khăn kinh tế.',
    youtubeId: 'L_jWHffIx5E', // Placeholder video ID
  },
  {
    id: 3,
    title: 'Đối thoại cùng doanh nghiệp quý 3/2024',
    description: 'Toàn cảnh buổi đối thoại giữa cơ quan thuế và cộng đồng doanh nghiệp trên địa bàn, giải đáp các vướng mắc và ghi nhận ý kiến đóng góp.',
    youtubeId: '3tmd-ClpJxA', // Placeholder video ID
  },
];

export const mockAnnouncements: Announcement[] = [
  {
    id: 1,
    title: 'Thời gian tiếp nhận hồ sơ kê khai tại bộ phận một cửa',
    date: '18/07/2024',
    content: 'Bộ phận một cửa sẽ tiếp nhận hồ sơ từ 7:30 sáng đến 17:00 chiều, từ thứ Hai đến thứ Sáu hàng tuần. Người nộp thuế vui lòng đến trong khung giờ trên để được phục vụ.',
    type: 'Thông tin chung',
  },
  {
    id: 2,
    title: 'Công văn số 123/TCT-DNNCN về việc hướng dẫn quyết toán thuế TNCN',
    date: '12/07/2024',
    content: 'Tổng cục Thuế ban hành công văn số 123/TCT-DNNCN để hướng dẫn chi tiết một số nội dung vướng mắc trong quá trình quyết toán thuế TNCN năm 2024.',
    type: 'Công văn',
  },
  {
    id: 3,
    title: 'Hạn chót nộp thuế môn bài năm 2025',
    date: '05/07/2024',
    content: 'Hạn cuối để nộp thuế môn bài cho năm 2025 là ngày 30/01/2025. Đề nghị các tổ chức, cá nhân thực hiện nghĩa vụ thuế đúng thời hạn quy định.',
    type: 'Thời hạn',
  },
];

export const mockForms: FormItem[] = [
    {
        id: 1,
        name: 'Tờ khai quyết toán thuế TNDN (03/TNDN)',
        description: 'Dành cho doanh nghiệp kê khai quyết toán thuế Thu nhập doanh nghiệp hàng năm.',
        fileUrl: '#',
        format: 'Excel'
    },
    {
        id: 2,
        name: 'Tờ khai quyết toán thuế TNCN (02/QTT-TNCN)',
        description: 'Dành cho cá nhân có thu nhập từ tiền lương, tiền công tự quyết toán thuế.',
        fileUrl: '#',
        format: 'Word'
    },
    {
        id: 3,
        name: 'Giấy đề nghị gia hạn nộp thuế',
        description: 'Mẫu giấy đề nghị gia hạn thời gian nộp thuế và tiền thuê đất.',
        fileUrl: '#',
        format: 'PDF'
    },
];