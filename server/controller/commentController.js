const Comment = require('../models/comments');

class CommentController {
    static createComment = async (req, res) => {
        try {
            const { blogId, text } = req.body;

            const newComment = new Comment({
                blogId,
                userId: req.userId,
                text,
            });

            await newComment.save();

            res.status(201).json({ message: 'Comment added', comment: newComment });

        } catch (error) {
            res.status(500).json({ message: 'Failed to post comment' });
        }
    }

    static getComments = async (req, res) => {
        const comments = await Comment.find({ blogId: req.params.id })
            .populate('userId', 'username')
            .sort({ createdAt: -1 });

        const formatted = comments.map(c => ({
            _id: c._id,
            userName: c.userId.username,
            text: c.text,
            createdAt: c.createdAt,
        }));

        res.json(formatted);
    }

    static updateComment = async (req, res) => {
        try {
            const { id } = req.params;
            const { text } = req.body;
            const userId = req.userId;

            const comment = await Comment.findById(id);
            if (!comment) return res.status(404).json({ message: 'Comment not found' });

            if (comment.userId.toString() !== userId) {
                return res.status(403).json({ message: 'Unauthorized' });
            }

            comment.text = text;
            await comment.save();

            res.json({ message: 'Comment updated', comment });
        } catch (error) {
            res.status(500).json({ message: 'Failed to update comment' });
        }
    };
}

module.exports = CommentController;