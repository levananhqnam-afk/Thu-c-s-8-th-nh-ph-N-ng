// types.ts

// Tin nhắn trong cuộc trò chuyện với AI
export interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
}

// Bài viết tin tức
export interface NewsArticle {
  id: number;
  title: string;
  category: string;
  summary: string;
  content: string;
  date: string;
  imageUrl: string;
  attachment?: string;
}

// Video
export interface VideoItem {
  id: number;
  title: string;
  description: string;
  youtubeId: string;
}

// Thông báo
export interface Announcement {
  id: number;
  title: string;
  date: string;
  content: string;
  type: 'Công văn' | 'Thời hạn' | 'Thông tin chung';
}

// Biểu mẫu
export interface FormItem {
  id: number;
  name: string;
  description: string;
  fileUrl: string;
  format: 'PDF' | 'Word' | 'Excel';
}

// Tùy chọn thông báo
export interface NotificationPreferences {
    email: boolean;
    sms: boolean;
}

// Người dùng (Người nộp thuế)
export interface User {
    taxId: string;
    name: string;
    notificationPreferences?: NotificationPreferences;
    // Mật khẩu sẽ không được lưu trong state, chỉ dùng để xác thực
}