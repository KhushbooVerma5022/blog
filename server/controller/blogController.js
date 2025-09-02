const Blog = require('../models/blog');

class blogController {
    static createBlog = async (req, res) => {
        const userId = req.userId;
        const data = req.body;
        const filePath = req.file ? '/public/images/' + req.file.filename : "";

        try {
            const blog = new Blog({
                userId: userId,
                title: data.title,
                content: data.content,
                image: filePath,
                category: data.category,
                published: data.published,
                author: userId,
            })

            const savedBlog = await blog.save();
            res.status(200).json(savedBlog);

        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    static getBlogByUser = async (req, res) => {
        const userId = req.userId;

        try {
            const blogs = await Blog.find({ userId: userId }).sort({
                '_id': -1
            });
            
            const formattedData = blogs.map((blog) => ({
                userId: userId,
                id: blog._id,
                title: blog.title,
                content: blog.content,
                image: `${process.env.ASSET_URL}${blog.image}`,
                category: blog.category,
                published: blog.published,
                createdAt: blog.createdAt
            }))

            res.status(200).json(formattedData);

        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    static getBlog = async (req, res) => {
        try {
            const blogs = await Blog.find({ published: true }).sort({
                '_id': -1
            });

            const formattedData = blogs.map((blog) => ({
                id: blog._id,
                title: blog.title,
                content: blog.content,
                image: `${process.env.ASSET_URL}${blog.image}`,
                category: blog.category,
                published: blog.published,
                createdAt: blog.createdAt
            }))

            res.status(200).json(formattedData);

        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    static getBlogByCategory = async (req, res) => {
        const { category } = req.params;
        try {
            const blogs = await Blog.find({ category: category });

            const formattedData = blogs.map((blog) => ({
                id: blog._id,
                title: blog.title,
                content: blog.content,
                image: `${process.env.ASSET_URL}${blog.image}`,
                category: blog.category,
                published: blog.published,
                createdAt: blog.createdAt
            }))

            res.status(200).json(formattedData);

        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    static getBlogById = async (req, res) => {
        const { id } = req.params;
        try {
            const blogs = await Blog.findById(id).populate('author', 'name');
            if (!blogs) {
                res.status(404).json({ message: 'Blog not found' });
            }
            const formattedData = {
                id: blogs._id,
                title: blogs.title,
                content: blogs.content,
                image: `${process.env.ASSET_URL}${blogs.image}`,
                category: blogs.category,
                published: blogs.published,
                createdAt: blogs.createdAt,
                author: blogs.author.name,
            }
            res.status(200).json(formattedData);

        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    static searchBlog = async (req, res) => {
        const { title } = req.query;

        let query = {};
        if (title && title.trim()) {
            query.title = { $regex: title, $options: 'i' };
        }

        try {
            const blogs = await Blog.find(query).exec();

            if (blogs.length === 0) {
                return res.status(404).json({ message: 'No blogs found matching your criteria' });
            }

            const formattedData = blogs.map((blog) => ({
                id: blog._id,
                title: blog.title,
                content: blog.content,
                image: `${process.env.ASSET_URL}${blog.image}`,
                category: blog.category,
                published: blog.published,
                createdAt: blog.createdAt
            }))

            res.status(200).json(formattedData);

        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    static editBlog = async (req, res) => {
        const { id } = req.params;
        const data = req.body;

        try {
            const updatedBlog = await Blog.findByIdAndUpdate(
                id,
                data,
                {
                    new: true,
                    runValidators: true
                }
            );

            if (!updatedBlog) {
                return res.status(404).json({ message: 'Blog not found' })
            }
            res.json(updatedBlog);

        } catch (error) {
            res.status(500).json({ message: error.message })
        }
    }

    static deleteBlog = async (req, res) => {
        try {
            const blogId = req.params.id;
            const deletedBlog = await Blog.findByIdAndDelete(blogId);

            if (!deletedBlog) {
                return res.status(404).json({ message: "Blog not found" });
            }

            res.status(200).json({ message: "Blog deleted successfully" });
        } catch (error) {
            console.error("Error deleting blog:", error);
            res.status(500).json({ message: "Internal Server Error" });
        }
    }

}

module.exports = blogController;