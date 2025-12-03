import { BlogPost } from "../types/blog";

export const BLOG_POSTS: BlogPost[] = [
    {
        id: "1",
        title: "Tại sao tôi chọn React để bắt đầu sự nghiệp?",
        excerpt: "React không chỉ là một thư viện, nó là một hệ sinh thái. Cùng tìm hiểu lý do vì sao nó lại hot đến vậy.",
        author: "Dev Thực Tập",
        publishedAt: "2023-10-15",
        tags: ["React", "Career", "Frontend"],
        coverImage: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
        content: `
# Tại sao React?

Khi mới bắt đầu học lập trình web, tôi đã phân vân giữa Angular, Vue và React. Cuối cùng tôi chọn React vì:

1. **Cộng đồng lớn:** Có lỗi là có StackOverflow lo.
2. **Component-based:** Tư duy chia nhỏ giao diện rất hay.
3. **Cơ hội việc làm:** Rất nhiều công ty tuyển dụng.

## Kết luận
Nếu bạn đang phân vân, hãy thử React ngay nhé!
        `
    },
    {
        id: "2",
        title: "Clean Architecture trong React",
        excerpt: "Cách tổ chức thư mục giúp dự án của bạn dễ bảo trì và mở rộng hơn gấp 10 lần.",
        author: "Dev Thực Tập",
        publishedAt: "2023-10-20",
        tags: ["Architecture", "Clean Code", "TypeScript"],
        coverImage: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?w=800&q=80",
        content: `
# Clean Architecture là gì?

Là cách chúng ta chia code thành các tầng riêng biệt:
- **UI Layer:** Chỉ lo hiển thị.
- **Logic Layer (Hooks):** Xử lý state.
- **Service Layer:** Gọi API.

Việc này giúp code không bị "Spaghetti".
        `
    }
];