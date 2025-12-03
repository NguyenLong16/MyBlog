export interface BlogPost {
    id: string;
    title: string;
    excerpt: string; // Đoạn mô tả ngắn hiển thị ở trang chủ
    content: string; // Nội dung bài viết (Markdown)
    author: string;
    coverImage: string; // Ảnh bìa
    publishedAt: string; // Ngày đăng (ISO string)
    tags: string[];
}