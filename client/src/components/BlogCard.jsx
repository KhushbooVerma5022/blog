import React from 'react';

const BlogCard = ({ title, content, category, image }) => {
    return (
        <div className="bg-white rounded-xl shadow-md overflow-hidden transition duration-300 hover:shadow-xl w-full max-w-[300px] flex flex-col h-full">
            <div className="h-36 w-full">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover"
                />
            </div>

            <div className="p-4 flex flex-col flex-1">
                {category && (
                    <span className="text-xs font-semibold text-violet-700 bg-violet-100 px-3 py-1 rounded-full mb-2 self-start">
                        {category}
                    </span>
                )}

                <h2 className="text-base font-semibold text-gray-800 mb-1 line-clamp-2">
                    {title}
                </h2>

                <p className="text-sm text-gray-600 line-clamp-3 flex-1">
                    {content || 'No content available.'}
                </p>
            </div>
        </div>
    );
};

export default BlogCard;
