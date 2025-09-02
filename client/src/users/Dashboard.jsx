import React, { useEffect, useState } from 'react';
import { FaRegFileAlt, FaRegCommentDots, FaRegNewspaper } from 'react-icons/fa';
import api from '../services/api';

const Dashboard = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('Usertoken');

    api
      .get('user/blog', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        setBlogs(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  return (
    <div className="p-4 sm:p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <div className="flex items-center p-4 bg-white shadow-sm rounded-lg">
          <div className="text-blue-500 text-4xl mr-4 p-3 bg-blue-100 rounded-full">
            <FaRegFileAlt />
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-semibold">{blogs.length}</p>
            <p className="text-gray-500 text-sm sm:text-base">Blogs</p>
          </div>
        </div>

        <div className="flex items-center p-4 bg-white shadow-sm rounded-lg">
          <div className="text-blue-500 text-4xl mr-4 p-3 bg-blue-100 rounded-full">
            <FaRegCommentDots />
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-semibold">    {blogs.filter(blog => blog.published === false).length} </p>
            <p className="text-gray-500 text-sm sm:text-base">Draft</p>
          </div>
        </div>
      </div>

      <h1 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-4 flex items-center">
        <FaRegNewspaper className="text-blue-600 mr-2 text-2xl sm:text-3xl" />
        Latest Blogs
      </h1>

      <div className="w-full overflow-x-auto bg-white shadow-md rounded-lg">
        <table className="min-w-full divide-y divide-gray-200 text-sm sm:text-base">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 sm:px-6 py-3 text-left font-semibold text-gray-600 uppercase tracking-wider">
                #
              </th>
              <th className="px-4 sm:px-6 py-3 text-left font-semibold text-gray-600 uppercase tracking-wider">
                Blog Title
              </th>
              <th className="px-4 sm:px-6 py-3 text-left font-semibold text-gray-600 uppercase tracking-wider">
                Date
              </th>
              <th className="px-4 sm:px-6 py-3 text-left font-semibold text-gray-600 uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {blogs.length === 0 ? (
              <tr>
                <td
                  colSpan="4"
                  className="px-4 sm:px-6 py-6 text-center text-gray-500"
                >
                  No blogs available.
                </td>
              </tr>
            ) : (
              blogs.slice(0,3).map((blog, index) => (
                <tr
                  key={blog.id || index}
                  className="hover:bg-gray-50 transition duration-150 ease-in-out"
                >
                  <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-gray-700">
                    {index + 1}
                  </td>
                  <td className="px-4 sm:px-6 py-4 whitespace-nowrap font-medium text-gray-800 truncate max-w-[150px] sm:max-w-[250px]">
                    {blog.title}
                  </td>
                  <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-gray-600">
                    {new Date(blog.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2 py-1 rounded-full text-xs sm:text-sm font-semibold ${blog.published
                          ? 'bg-green-100 text-green-700'
                          : 'bg-yellow-100 text-yellow-700'
                        }`}
                    >
                      {blog.published ? 'Published' : 'UnPublished'}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
