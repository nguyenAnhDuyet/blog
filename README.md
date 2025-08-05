# Blog Cá Nhân - Duyệt Blog

Một blog cá nhân được xây dựng với Next.js, Tailwind CSS và Contentlayer để chia sẻ kiến thức về công nghệ, lập trình và những trải nghiệm trong cuộc sống.

## 🚀 Tính năng

- **Responsive Design**: Giao diện đẹp mắt và tương thích với mọi thiết bị
- **Dark/Light Mode**: Chế độ tối và sáng có thể chuyển đổi
- **SEO Optimized**: Tối ưu hóa cho công cụ tìm kiếm
- **Fast Performance**: Tốc độ tải trang nhanh
- **MDX Support**: Hỗ trợ viết bài với Markdown và React components
- **Category System**: Hệ thống phân loại bài viết
- **Contact Form**: Form liên hệ tích hợp
- **Social Media Integration**: Tích hợp mạng xã hội

## 🛠️ Công nghệ sử dụng

- **Next.js 14**: Framework React hiện đại
- **Tailwind CSS**: Framework CSS utility-first
- **Contentlayer**: CMS headless cho nội dung
- **MDX**: Markdown với React components
- **React Hook Form**: Quản lý form
- **Framer Motion**: Animation

## 📦 Cài đặt

1. Clone repository:
```bash
git clone https://github.com/your-username/your-blog-repo.git
cd your-blog-repo
```

2. Cài đặt dependencies:
```bash
npm install
```

3. Chạy development server:
```bash
npm run dev
```

4. Mở [http://localhost:3000](http://localhost:3000) trong trình duyệt

## 📝 Cấu hình

### 1. Cập nhật thông tin cá nhân

Chỉnh sửa file `src/utils/siteMetaData.js`:

```javascript
const siteMetadata = {
    title: 'Blog Cá Nhân - Chia sẻ kiến thức và trải nghiệm',
    author: 'Tên của bạn',
    headerTitle: 'Blog Cá Nhân',
    description: 'Mô tả blog của bạn',
    email: 'your-email@gmail.com',
    github: 'https://github.com/your-username',
    // ... các thông tin khác
}
```

### 2. Thêm bài viết mới

Tạo thư mục mới trong `content/blogs/` với cấu trúc:

```
content/blogs/ten-bai-viet/
├── index.mdx
└── image.jpg
```

### 3. Tùy chỉnh giao diện

- **Logo**: Thay đổi file `public/profile-img.png`
- **Colors**: Chỉnh sửa trong `tailwind.config.js`
- **Fonts**: Thay đổi trong `src/app/layout.js`

## 🎨 Tùy chỉnh

### Thay đổi màu sắc

Chỉnh sửa file `tailwind.config.js`:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        dark: "#1C1C1C",
        light: "#FCFCFC",
        // Thêm màu sắc của bạn
      }
    }
  }
}
```

### Thêm trang mới

1. Tạo file trong `src/app/`
2. Export component mặc định
3. Thêm route vào navigation

## 📱 Responsive

Blog được thiết kế responsive với breakpoints:
- Mobile: < 640px
- Tablet: 640px - 1024px  
- Desktop: > 1024px

## 🚀 Deployment

### Vercel (Khuyến nghị)

1. Push code lên GitHub
2. Kết nối với Vercel
3. Deploy tự động

### Netlify

1. Build project: `npm run build`
2. Upload thư mục `out/` lên Netlify

## 📄 License

MIT License - xem file [LICENSE](LICENSE) để biết thêm chi tiết.

## 🤝 Đóng góp

Mọi đóng góp đều được chào đón! Hãy:

1. Fork project
2. Tạo feature branch
3. Commit changes
4. Push to branch
5. Tạo Pull Request

## 📞 Liên hệ

- Email: your-email@gmail.com
- GitHub: [@your-username](https://github.com/your-username)
- LinkedIn: [Your Name](https://linkedin.com/in/your-profile)

---

Được tạo với ❤️ bởi [Duyệt](https://github.com/your-username)

