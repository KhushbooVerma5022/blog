import React, { useEffect, useState } from 'react';
import { FiUpload } from 'react-icons/fi';
import api from '../services/api';
import { useNavigate, useParams } from 'react-router-dom';

const EditBlog = () => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [category, setCategory] = useState('');
    const [image, setImage] = useState(null);
    const [published, setPublished] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);

    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        const fetchBlog = async () => {
            try {
                const response = await api.get(`blogs/${id}`);
                const blog = response.data;

                setTitle(blog.title);
                setContent(blog.content);
                setCategory(blog.category);
                setImage(blog.image);
                setPublished(blog.published);
            } catch (error) {
                console.error('Error fetching blog:', error);
                alert('Failed to load blog details.');
            }
        };

        fetchBlog();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title || !content || !category) {
            alert('Please fill in all fields!');
            return;
        }

        const formData = new FormData();
        formData.append('title', title);
        formData.append('content', content);
        formData.append('category', category);
        formData.append('published', published);

        if (selectedFile) {
            formData.append('file', selectedFile);
        }

        try {
            const response = await api.put(`blogs/edit/${id}`, formData);
            console.log('Update successful:', response.data);
            navigate('/user/bloglist');
        } catch (error) {
            console.error('Upload error:', error);
            alert('Failed to update the blog.');
        }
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
            <h1 className="text-3xl font-semibold text-center text-gray-800 mb-6">Edit Blog Post</h1>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="flex justify-center">
                    <label
                        htmlFor="image-upload"
                        className="cursor-pointer flex items-center justify-center w-24 h-24 bg-gray-200 border-2 border-dashed border-gray-300 rounded-lg hover:bg-gray-300 transition duration-300"
                    >
                        <FiUpload className="text-2xl text-gray-600" />
                        <input
                            type="file"
                            id="image-upload"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="hidden"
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
                        onChange={(e) => setPublished(e.target.checked)}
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
                        Update Blog
                    </button>
                </div>
            </form>
        </div>
    );
};

export default EditBlog;
