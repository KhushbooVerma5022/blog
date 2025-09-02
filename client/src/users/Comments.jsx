import React, { useEffect, useState } from 'react';
import api from '../services/api';

const Comments = () => {
  const [comments, setComments] = useState([]);
  const token = localStorage.getItem('Usertoken');

  useEffect(() => {
    const fetchComments = async () => {
      try {
        const res = await api.get('/comments/user', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setComments(res.data);
      } catch (error) {
        console.error('Error fetching comments:', error);
      }
    };

    fetchComments();
  }, []);

  return (
    <div className="max-w-5xl mx-auto mt-10 p-6 bg-white shadow-md rounded-lg">
      <h2 className="text-3xl font-semibold text-gray-800 mb-6">Your Comments</h2>

      {comments.length === 0 ? (
        <p className="text-gray-500">You have not made any comments yet.</p>
      ) : (
        <ul className="space-y-6">
          {comments.map(comment => (
            <li key={comment._id} className="border border-gray-200 rounded-md p-4">
              <h3 className="text-lg font-semibold text-blue-600">
                {comment.blogTitle}
              </h3>
              <p className="text-sm text-gray-600 mb-2">
                Commented by: <span className="font-medium">{comment.userName}</span> &nbsp;|&nbsp;
                <span>{new Date(comment.createdAt).toLocaleString()}</span>
              </p>
              <p className="text-gray-800">{comment.text}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Comments;
