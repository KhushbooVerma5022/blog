import React, { useState } from 'react';
import api from '../services/api';
import { FiEdit } from 'react-icons/fi';

const CommentItem = ({ comment, onUpdate }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(comment.text);
    const token = localStorage.getItem('Usertoken');
    const username = localStorage.getItem('username');

    const handleSave = async () => {
        try {
            const res = await api.put(`comments/edit/${comment._id}`,
                { text: editText },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            onUpdate(res.data.comment);
            setIsEditing(false);
        } catch (error) {
            console.error('Failed to update comment', error);
            alert('Failed to update comment');
        }
    };

    const isUserOwner = token && username === comment.userName;

    return (
        <div
            key={comment._id}
            className="flex items-start space-x-4 p-4 bg-white border border-gray-200 rounded-lg shadow-sm"
        >
            <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-violet-600 text-white flex items-center justify-center rounded-full font-semibold text-lg uppercase">
                    {comment.userName?.charAt(0) || 'U'}
                </div>
            </div>

            <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                    <span className="font-medium text-gray-800">{comment.userName}</span>

                    <div className="text-right flex flex-col items-end">
                        <div className="text-sm text-gray-500">
                            {new Date(comment.createdAt).toLocaleDateString()}
                        </div>
                        <div className="text-xs text-gray-400">
                            {new Date(comment.createdAt).toLocaleTimeString()}
                        </div>

                        {isUserOwner && !isEditing && (
                            <button
                                onClick={() => setIsEditing(true)}
                                className="mt-1 text-gray-500 hover:text-violet-600"
                                title="Edit comment"
                            >
                                <FiEdit className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                </div>

                {isEditing ? (
                    <>
                        <textarea
                            className="w-full p-2 border border-gray-300 rounded"
                            rows={3}
                            value={editText}
                            onChange={(e) => setEditText(e.target.value)}
                        />
                        <div className="mt-2 space-x-2">
                            <button
                                onClick={handleSave}
                                className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
                            >
                                Save
                            </button>
                            <button
                                onClick={() => {
                                    setEditText(comment.text);
                                    setIsEditing(false);
                                }}
                                className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
                            >
                                Cancel
                            </button>
                        </div>
                    </>
                ) : (
                    <p className="text-gray-700">{comment.text}</p>
                )}
            </div>
        </div>

    );
};

export default CommentItem;
