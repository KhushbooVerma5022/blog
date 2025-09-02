import React, { useEffect, useState } from 'react';
import { FiCpu, FiHeart, FiGlobe, FiCoffee, FiGrid, FiTrendingUp } from 'react-icons/fi';
import BlogCard from './BlogCard';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

const categories = [
    { name: 'All', icon: FiGrid },
    { name: 'Technology', icon: FiCpu },
    { name: 'Lifestyle', icon: FiHeart },
    { name: 'Travel', icon: FiGlobe },
    { name: 'Food', icon: FiCoffee },
    { name: 'Health', icon: FiTrendingUp },
];

const HomePage = () => {
    const [blogs, setBlogs] = useState([]);
    const [category, setcategory] = useState('All');
    const [search, setsearch] = useState("")
    const navigate = useNavigate();

        const fetchBlogs = async () => {
            let url = 'blogs';
            if (category && category !== 'All') {
                url = `blogs/category/${category}`;
            } else if (search) {
                url = `blogs/search?title=${search}`;
            }

            try {
                const response = await api.get(url)
                setBlogs(response.data);
            } catch (error) {
                console.error('Failed to fetch blogs:', error);
            }
        };

        useEffect(() => {
          fetchBlogs();
        }, [category, search])
        

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    }

    return (
        <div className=" min-h-screen mb-10">
            <section className="text-center py-16 mt-10 px-4 max-w-3xl mx-auto">
                <h1 className="text-4xl md:text-6xl lg:text-10xl font-bold mb-4 pb-6">
                    Your own <span className='text-violet-700'>Blogging</span> website
                </h1>
                <p
                    className="text-lg text-gray-600">
                    Join thousands of passionate writers and readers who believe in the power of words. Whether you’re here to learn, express, or connect — this is your space to grow.
                </p>
            </section>


            <section className="flex justify-center py-6 px-4">
                <div className="flex w-full max-w-xl">
                    <input
                        type="text"
                        onChange={(e) => setsearch(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Search blogs..."
                        className="flex-grow px-4 py-3 border border-violet-300 rounded-l-md shadow-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                    />
                    <button
                        className="bg-violet-600 text-white cursor-pointer font-medium px-6 rounded-r-md hover:bg-violet-700 transition duration-200 focus:outline-none focus:ring-2 focus:ring-violet-500"
                    >
                        Search
                    </button>
                </div>
            </section>


            <section className="px-4 py-10 flex items-center">
                <div className="flex space-x-4 overflow-x-auto no-scrollbar max-w-5xl mx-auto px-2">
                    {categories.map(({ name, icon: Icon }) => (
                        <button
                            key={name}
                            className="flex items-center cursor-pointer whitespace-nowrap bg-white text-gray-600 border border-violet-300 font-medium py-2 px-5 rounded-full shadow-sm hover:bg-violet-100 hover:shadow-lg transition duration-200 focus:bg-violet-200 focus:border-violet-800 focus:text-black"
                            onClick={() => setcategory(name)}
                        >
                            <Icon className="w-5 h-5 mr-2 text-violet-700" />
                            {name}
                        </button>
                    ))}
                </div>
            </section>

            <div className="pt-6 min-h-screen mt-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                        {blogs.map((blog) => (
                            <div
                                key={blog.id}
                                onClick={() => navigate(`/blogs/${blog.id}`)}
                                className="cursor-pointer"
                            >
                                <BlogCard   
                                    title={blog.title}
                                    image={blog.image}
                                    category={blog.category}
                                    content={blog.content}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>



        </div>
    );
};

export default HomePage;
