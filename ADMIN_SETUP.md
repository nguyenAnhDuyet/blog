# 🚀 Admin Dashboard Setup Guide

## 📋 Prerequisites

1. **Supabase Account**: Tạo tài khoản tại [supabase.com](https://supabase.com)
2. **Node.js**: Version 16+ 
3. **npm/yarn**: Package manager

## 🛠️ Setup Steps

### 1. **Cài đặt Dependencies**

```bash
npm install
```

### 2. **Setup Supabase Database**

1. Tạo project mới trên Supabase
2. Vào **SQL Editor** và chạy script `supabase-schema.sql`
3. Lấy **URL** và **Anon Key** từ Settings > API

### 3. **Cấu hình Environment Variables**

Tạo file `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. **Setup Authentication**

1. Vào **Authentication > Settings** trong Supabase
2. Enable **Email Auth**
3. Tạo user admin đầu tiên:
   - Vào **Authentication > Users**
   - Click **Add User**
   - Nhập email và password

### 5. **Chạy Development Server**

```bash
npm run dev
```

## 🎯 Admin Dashboard Features

### **📝 Blog Management**
- ✅ Create/Edit/Delete blog posts
- ✅ Rich text editor (React Quill)
- ✅ Image upload support
- ✅ Category & tag management
- ✅ Draft/Published status
- ✅ Featured posts
- ✅ Search & filter
- ✅ Pagination (20 posts/page)

### **📥 Bulk Import**
- ✅ JSON/CSV import
- ✅ File upload
- ✅ Progress tracking
- ✅ Auto tag creation
- ✅ Error handling
- ✅ Sample data format

### **📊 Analytics**
- ✅ View counter tracking
- ✅ Reading time calculation
- ✅ Author attribution
- ✅ Creation/update timestamps

## 🔧 Database Schema

### **Tables:**
- `blogs` - Main blog posts
- `categories` - Blog categories  
- `tags` - Blog tags
- `blog_tags` - Many-to-many relationship
- `views` - View counter (existing)

### **Key Features:**
- Row Level Security (RLS)
- Automatic timestamps
- UUID primary keys
- Foreign key constraints
- Indexes for performance

## 📱 Admin URLs

- **Blog List**: `/admin/blogs`
- **Create Post**: `/admin/blogs/create`
- **Edit Post**: `/admin/blogs/edit/[id]`
- **Bulk Import**: `/admin/import`

## 🚀 Performance Optimizations

### **Database:**
- Indexes on frequently queried columns
- Pagination for large datasets
- Efficient queries with joins

### **Frontend:**
- Lazy loading for rich text editor
- Debounced search
- Optimistic updates
- Error boundaries

## 🔒 Security Features

- **Authentication**: Supabase Auth
- **Authorization**: RLS policies
- **Input Validation**: Client & server-side
- **SQL Injection**: Parameterized queries
- **XSS Protection**: Content sanitization

## 📈 Scalability

### **Database:**
- Supports 10,000+ blog posts
- Efficient pagination
- Optimized queries
- Connection pooling

### **Import Performance:**
- Batch processing
- Progress tracking
- Error recovery
- Memory efficient

## 🛠️ Customization

### **Add New Fields:**
1. Update database schema
2. Modify BlogEditor component
3. Update import/export logic

### **Add New Features:**
1. Create new components
2. Add to AdminLayout navigation
3. Create corresponding pages

## 🐛 Troubleshooting

### **Common Issues:**

1. **Authentication Error**
   - Check Supabase URL/Key
   - Verify user exists
   - Check RLS policies

2. **Import Failures**
   - Validate data format
   - Check required fields
   - Review error logs

3. **Performance Issues**
   - Check database indexes
   - Monitor query performance
   - Optimize large imports

## 📞 Support

- **Documentation**: [Supabase Docs](https://supabase.com/docs)
- **Community**: [Supabase Discord](https://discord.supabase.com)
- **Issues**: GitHub repository

---

**Happy Blogging! 🎉** 