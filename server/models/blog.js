const mongoose = require('../database/connection');

const blogSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    title: String,
    content: String,
    image: String,
    category: {
        type: String,
        enum: ['Technology', 'Lifestyle', 'Travel', 'Food', 'Health'],
        required: true,
    },
    published: {
        type: Boolean,
        default: false,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
})

const Blog = mongoose.model('Blog', blogSchema);

module.exports = Blog;