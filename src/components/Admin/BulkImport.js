"use client";
import React, { useState } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

const BulkImport = () => {
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [importData, setImportData] = useState('');
  const [importType, setImportType] = useState('json');

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      setImportData(e.target.result);
    };
    reader.readAsText(file);
  };

  const parseData = () => {
    try {
      if (importType === 'json') {
        return JSON.parse(importData);
      } else if (importType === 'csv') {
        const lines = importData.split('\n');
        const headers = lines[0].split(',').map(h => h.trim());
        const data = lines.slice(1).map(line => {
          const values = line.split(',').map(v => v.trim());
          const obj = {};
          headers.forEach((header, index) => {
            obj[header] = values[index];
          });
          return obj;
        });
        return data;
      }
    } catch (error) {
      throw new Error('Invalid data format');
    }
  };

  const generateSlug = (title) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  };

  const handleBulkImport = async () => {
    if (!importData.trim()) {
      alert('Please provide data to import');
      return;
    }

    setLoading(true);
    setProgress(0);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      const data = parseData();
      const totalItems = data.length;
      let successCount = 0;
      let errorCount = 0;

      for (let i = 0; i < data.length; i++) {
        try {
          const item = data[i];
          
          // Prepare blog data
          const blogData = {
            title: item.title || item.Title || '',
            slug: item.slug || item.Slug || generateSlug(item.title || item.Title),
            description: item.description || item.Description || '',
            content: item.content || item.Content || '',
            excerpt: item.excerpt || item.Excerpt || '',
            featured_image: item.featured_image || item.FeaturedImage || '',
            is_published: item.is_published === 'true' || item.IsPublished === 'true' || false,
            is_featured: item.is_featured === 'true' || item.IsFeatured === 'true' || false,
            author_id: user.id,
            reading_time: Math.ceil((item.content || item.Content || '').split(' ').length / 200)
          };

          // Insert blog
          const { data: blog, error: blogError } = await supabase
            .from('blogs')
            .insert(blogData)
            .select()
            .single();

          if (blogError) throw blogError;

          // Handle tags if provided
          if (item.tags || item.Tags) {
            const tagNames = (item.tags || item.Tags).split(',').map(t => t.trim());
            const tagIds = [];

            for (const tagName of tagNames) {
              // Check if tag exists
              let { data: existingTag } = await supabase
                .from('tags')
                .select('id')
                .eq('name', tagName)
                .single();

              if (!existingTag) {
                // Create new tag
                const { data: newTag } = await supabase
                  .from('tags')
                  .insert({
                    name: tagName,
                    slug: generateSlug(tagName)
                  })
                  .select()
                  .single();
                existingTag = newTag;
              }

              if (existingTag) {
                tagIds.push(existingTag.id);
              }
            }

            // Link tags to blog
            if (tagIds.length > 0) {
              const blogTags = tagIds.map(tagId => ({
                blog_id: blog.id,
                tag_id: tagId
              }));
              await supabase.from('blog_tags').insert(blogTags);
            }
          }

          successCount++;
        } catch (error) {
          console.error(`Error importing item ${i + 1}:`, error);
          errorCount++;
        }

        setProgress(((i + 1) / totalItems) * 100);
      }

      alert(`Import completed!\nSuccess: ${successCount}\nErrors: ${errorCount}`);
    } catch (error) {
      console.error('Import error:', error);
      alert('Import failed: ' + error.message);
    } finally {
      setLoading(false);
      setProgress(0);
    }
  };

  const sampleData = {
    json: `[
  {
    "title": "Sample Blog Post",
    "description": "This is a sample blog post",
    "content": "<p>This is the content of the blog post.</p>",
    "excerpt": "A brief excerpt of the post",
    "tags": "JavaScript, React, Web Development",
    "is_published": "true",
    "is_featured": "false"
  }
]`,
    csv: `title,description,content,excerpt,tags,is_published,is_featured
"Sample Blog Post","This is a sample blog post","<p>This is the content of the blog post.</p>","A brief excerpt of the post","JavaScript, React, Web Development","true","false"`
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Bulk Import Blog Posts</h1>

      <div className="space-y-6">
        {/* Import Type Selection */}
        <div>
          <label className="block text-sm font-medium mb-2">Import Format</label>
          <select
            value={importType}
            onChange={(e) => setImportType(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="json">JSON</option>
            <option value="csv">CSV</option>
          </select>
        </div>

        {/* File Upload */}
        <div>
          <label className="block text-sm font-medium mb-2">Upload File</label>
          <input
            type="file"
            accept={importType === 'json' ? '.json' : '.csv'}
            onChange={handleFileUpload}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Data Input */}
        <div>
          <label className="block text-sm font-medium mb-2">Or Paste Data</label>
          <textarea
            value={importData}
            onChange={(e) => setImportData(e.target.value)}
            rows={10}
            placeholder={`Paste your ${importType.toUpperCase()} data here...`}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 font-mono text-sm"
          />
        </div>

        {/* Sample Data */}
        <div>
          <details className="border border-gray-300 rounded-lg">
            <summary className="p-3 cursor-pointer font-medium">
              Show Sample Data Format
            </summary>
            <div className="p-3 bg-gray-50">
              <pre className="text-sm overflow-x-auto">
                {sampleData[importType]}
              </pre>
            </div>
          </details>
        </div>

        {/* Progress Bar */}
        {loading && (
          <div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div
                className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-600 mt-2">
              Importing... {Math.round(progress)}%
            </p>
          </div>
        )}

        {/* Import Button */}
        <div className="flex space-x-4">
          <button
            onClick={handleBulkImport}
            disabled={loading || !importData.trim()}
            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
          >
            {loading ? 'Importing...' : 'Start Import'}
          </button>
          <button
            onClick={() => setImportData('')}
            className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
          >
            Clear Data
          </button>
        </div>

        {/* Instructions */}
        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="font-medium text-blue-900 mb-2">Required Fields:</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li><strong>title</strong> - Blog post title</li>
            <li><strong>content</strong> - HTML content of the post</li>
            <li><strong>description</strong> - Brief description (optional)</li>
            <li><strong>excerpt</strong> - Short excerpt (optional)</li>
            <li><strong>tags</strong> - Comma-separated tags (optional)</li>
            <li><strong>is_published</strong> - "true" or "false" (optional, default: false)</li>
            <li><strong>is_featured</strong> - "true" or "false" (optional, default: false)</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default BulkImport; 