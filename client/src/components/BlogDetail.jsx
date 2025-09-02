import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { FiArrowLeft } from 'react-icons/fi';
import CommentItem from '../components/CommentItem';

const BlogDetail = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true);
        const response = await api.get(`blogs/${id}`);
        setBlog(response.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  useEffect(() => {
    const fetchComments = async () => {
      try {
        const res = await api.get(`/comments/blog/${id}`);
        setComments(res.data);
      } catch (err) {
        console.error('Failed to load comments', err);
      }
    };

    if (id) {
      fetchComments();
    }
  }, [id]);

  const handleAddComment = async () => {
    try {
      const token = localStorage.getItem('Usertoken');
      const res = await api.post('/comments',
        { blogId: id, text: newComment },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setNewComment(''); 
      setComments((prev) => [res.data.comment, ...prev]);
    } catch (err) {
      console.error('Failed to post comment', err);
    }
  };



  if (loading) {
    return (
      <div className="text-center py-20">
        <p className="text-xl text-gray-600">Loading blog...</p>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="text-center py-20">
        <p className="text-xl text-red-500">Blog not found.</p>
      </div>
    );
  }

  return (
    <>
      <div className="max-w-4xl mx-auto px-4 py-12 mt-20">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center cursor-pointer text-violet-600 hover:text-violet-800 mb-8 transition-colors"
        >
          <FiArrowLeft className="mr-2" />
          Back
        </button>

        <header className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-3">
            {blog.title}
          </h1>
          <p className="text-lg md:text-xl text-violet-600 font-semibold">
            By {blog.author || 'Unknown Author'}
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Published on  {new Date(blog.createdAt).toLocaleDateString()}
          </p>
        </header>

        {blog.image && (
          <div className="mb-12 rounded-lg overflow-hidden shadow-md">
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-auto max-h-[600px] object-cover rounded-md"
            />
          </div>
        )}

        <article className="prose prose-lg max-w-none text-gray-800 leading-relaxed">
          <div>{blog.content}</div>
        </article>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Comments</h2>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newComment.trim()) return;
              handleAddComment();
            }}
            className="mb-6"
          >
            <textarea
              rows="3"
              className="w-full p-3 border border-gray-300 rounded-md"
              placeholder="Write a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
            />
            <button
              type="submit"
              className="mt-2 px-4 py-2 bg-violet-600 text-white rounded hover:bg-violet-700"
            >
              Post Comment
            </button>
          </form>

          <div className="space-y-4">
            {comments.length === 0 ? (
              <p className="text-gray-500">No comments yet.</p>
            ) : (
              comments.map(comment => (
                <CommentItem
                  key={comment._id}
                  comment={comment}
                  onUpdate={(updatedComment) => {
                    setComments((prev) =>
                      prev.map((c) => (c._id === updatedComment._id ? updatedComment : c))
                    );
                  }}
                />
              ))
            )}
          </div>
        </section>

      </div>

    </>

  );
};

export default BlogDetail;
