import BlogEditor from '@/src/components/Admin/BlogEditor';
import AdminLayout from '@/src/components/Admin/AdminLayout';

export default function EditBlogPage({ params }) {
  return (
    <AdminLayout>
      <BlogEditor blogId={params.id} />
    </AdminLayout>
  );
} 