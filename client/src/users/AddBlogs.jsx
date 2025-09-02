import React, { useState } from 'react';
import { FiUpload } from 'react-icons/fi';
import api from '../services/api';

const AddBlog = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('');
  const [image, setImage] = useState(null);
  const [published, setpublished] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const token = localStorage.getItem('Usertoken');

    if (!title || !content || !category) {
      alert('Please fill in all fields!');
      return;
    }

    const formData = new FormData();
    formData.append('title', title);
    formData.append('content', content);
    formData.append('category', category);
    formData.append('file', selectedFile);
    formData.append('published', published);

    api.post('blog/create', formData, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'multipart/form-data'
      }
    })
      .then(response => {
        console.log('Upload success:', response.data);
        setTitle('');
        setContent('');
        setCategory('');
        setImage(null);
      })
      .catch(error => {
        console.error('Upload error:', error);
      });

  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setImage(URL.createObjectURL(file));
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-lg">
      <h1 className="text-3xl font-semibold text-center text-gray-800 mb-6">Add a New Blog Post</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex justify-center">
          <label
            htmlFor="image-upload"
            className="cursor-pointer flex items-center justify-center w-24 h-24 bg-gray-200 border-2 border-solid border-gray-300 rounded-lg hover:bg-gray-300 transition duration-300 ease-in-out">
            <FiUpload className="text-2xl text-gray-600" />
            <input
              type="file"
              name='file'
              id="image-upload"
              className="hidden"
              accept="image/*"
              onChange={handleImageUpload}
            />
          </label>
        </div>

        {image && (
          <div className="flex justify-center">
            <img
              src={image}
              alt="Preview"
              className="w-64 h-64 object-cover rounded-lg mt-4"
            />
          </div>
        )}

        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700">Title</label>
          <input
            type="text"
            id="title"
            placeholder="Enter Blog Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-md mt-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label htmlFor="content" className="block text-sm font-medium text-gray-700">Content</label>
          <textarea
            id="content"
            placeholder="Write your blog content here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-md mt-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows="6"
            required
          />
        </div>

        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-700">Category</label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-md mt-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          >
            <option value="">Select Category</option>
            <option value="Technology">Technology</option>
            <option value="Lifestyle">Lifestyle</option>
            <option value="Travel">Travel</option>
            <option value="Food">Food</option>
            <option value="Health">Health</option>
          </select>
        </div>

        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="published"
            checked={published}
            onChange={(e) => setpublished(e.target.checked)}
            className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label htmlFor="published" className="text-sm text-gray-700">
            Publish now
          </label>
        </div>


        <div className="text-center">
          <button
            type="submit"
            className="w-full py-3 bg-blue-600 text-white font-semibold rounded-md text-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Add Blog Post
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddBlog;
