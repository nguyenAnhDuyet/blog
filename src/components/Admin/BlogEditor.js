"use client";
import React, { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';

// Dynamic import for rich text editor
const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });
import 'react-quill/dist/quill.snow.css';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

const BlogEditor = ({ blogId = null }) => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);
  const [selectedTags, setSelectedTags] = useState([]);
  
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    description: '',
    content: '',
    excerpt: '',
    featured_image: '',
    is_published: false,
    is_featured: false,
    category_id: ''
  });

  useEffect(() => {
    fetchCategories();
    fetchTags();
    if (blogId) {
      fetchBlog();
    }
  }, [blogId]);

  const fetchCategories = async () => {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('name');
    
    if (!error) setCategories(data);
  };

  const fetchTags = async () => {
    const { data, error } = await supabase
      .from('tags')
      .select('*')
      .order('name');
    
    if (!error) setTags(data);
  };

  const fetchBlog = async () => {
    const { data, error } = await supabase
      .from('blogs')
      .select(`
        *,
        blog_tags(tag_id)
      `)
      .eq('id', blogId)
      .single();

    if (!error && data) {
      setFormData({
        title: data.title,
        slug: data.slug,
        description: data.description,
        content: data.content,
        excerpt: data.excerpt,
        featured_image: data.featured_image,
        is_published: data.is_published,
        is_featured: data.is_featured,
        category_id: data.category_id
      });
      setSelectedTags(data.blog_tags?.map(bt => bt.tag_id) || []);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      const blogData = {
        ...formData,
        author_id: user.id,
        reading_time: Math.ceil(formData.content.split(' ').length / 200) // Rough estimate
      };

      let result;
      if (blogId) {
        // Update existing blog
        result = await supabase
          .from('blogs')
          .update(blogData)
          .eq('id', blogId);
      } else {
        // Create new blog
        result = await supabase
          .from('blogs')
          .insert(blogData)
          .select()
          .single();
      }

      if (result.error) throw result.error;

      const blogIdToUse = blogId || result.data.id;

      // Update blog tags
      await supabase
        .from('blog_tags')
        .delete()
        .eq('blog_id', blogIdToUse);

      if (selectedTags.length > 0) {
        const blogTags = selectedTags.map(tagId => ({
          blog_id: blogIdToUse,
          tag_id: tagId
        }));
        await supabase.from('blog_tags').insert(blogTags);
      }

      router.push('/admin/blogs');
    } catch (error) {
      console.error('Error saving blog:', error);
      alert('Error saving blog: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleTitleChange = (title) => {
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    
    setFormData(prev => ({ ...prev, title, slug }));
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        {blogId ? 'Edit Blog Post' : 'Create New Blog Post'}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Title */}
        <div>
          <label className="block text-sm font-medium mb-2">Title</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => handleTitleChange(e.target.value)}
            className="admin-input"
            required
          />
        </div>

        {/* Slug */}
        <div>
          <label className="block text-sm font-medium mb-2">Slug</label>
          <input
            type="text"
            value={formData.slug}
            onChange={(e) => setFormData(prev => ({ ...prev, slug: e.target.value }))}
            className="admin-input"
            required
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium mb-2">Description</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
            rows={3}
            className="admin-textarea"
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium mb-2">Category</label>
          <select
            value={formData.category_id}
            onChange={(e) => setFormData(prev => ({ ...prev, category_id: e.target.value }))}
            className="admin-select"
          >
            <option value="">Select Category</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>

        {/* Tags */}
        <div>
          <label className="block text-sm font-medium mb-2">Tags</label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {tags.map(tag => (
              <label key={tag.id} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={selectedTags.includes(tag.id)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedTags(prev => [...prev, tag.id]);
                    } else {
                      setSelectedTags(prev => prev.filter(id => id !== tag.id));
                    }
                  }}
                  className="rounded"
                />
                <span>{tag.name}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Featured Image */}
        <div>
          <label className="block text-sm font-medium mb-2">Featured Image URL</label>
          <input
            type="url"
            value={formData.featured_image}
            onChange={(e) => setFormData(prev => ({ ...prev, featured_image: e.target.value }))}
            className="admin-input"
          />
        </div>

        {/* Content */}
        <div>
          <label className="block text-sm font-medium mb-2">Content</label>
          <ReactQuill
            value={formData.content}
            onChange={(content) => setFormData(prev => ({ ...prev, content }))}
            modules={{
              toolbar: [
                [{ 'header': [1, 2, 3, false] }],
                ['bold', 'italic', 'underline', 'strike'],
                [{ 'list': 'ordered'}, { 'list': 'bullet' }],
                [{ 'color': [] }, { 'background': [] }],
                ['link', 'image', 'code-block'],
                ['clean']
              ]
            }}
            className="h-64"
          />
        </div>

        {/* Excerpt */}
        <div>
          <label className="block text-sm font-medium mb-2">Excerpt</label>
          <textarea
            value={formData.excerpt}
            onChange={(e) => setFormData(prev => ({ ...prev, excerpt: e.target.value }))}
            rows={3}
            className="admin-textarea"
          />
        </div>

        {/* Checkboxes */}
        <div className="flex space-x-6">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={formData.is_published}
              onChange={(e) => setFormData(prev => ({ ...prev, is_published: e.target.checked }))}
              className="rounded"
            />
            <span>Published</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={formData.is_featured}
              onChange={(e) => setFormData(prev => ({ ...prev, is_featured: e.target.checked }))}
              className="rounded"
            />
            <span>Featured</span>
          </label>
        </div>

        {/* Submit Button */}
        <div className="flex space-x-4">
          <button
            type="submit"
            disabled={loading}
            className="admin-button"
          >
            {loading ? 'Saving...' : (blogId ? 'Update Post' : 'Create Post')}
          </button>
          <button
            type="button"
            onClick={() => router.push('/admin/blogs')}
            className="admin-button-secondary"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default BlogEditor; 