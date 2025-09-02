const express = require('express');
const router = express.Router();
const authUser = require('../middleware/authUser')
const upload = require('../middleware/upload');
const BlogController = require('../controller/blogController');
const UserController = require('../controller/userController');
const CommentController = require('../controller/commentController');

router.post('/users/create', UserController.createUsers);
router.post('/users/login', UserController.login);

router.get('/blogs',BlogController.getBlog);
router.get('/blogs/category/:category',BlogController.getBlogByCategory);
router.get('/blogs/search',BlogController.searchBlog);
router.get('/blogs/:id',BlogController.getBlogById);

router.post('/comments',authUser,CommentController.createComment);
router.get('/comments/blog/:id',CommentController.getComments);
router.put('/comments/edit/:id',authUser,CommentController.updateComment);

router.post('/blog/create', authUser, upload.single('file'), BlogController.createBlog);
router.put('/blogs/edit/:id',BlogController.editBlog);
router.delete('/blogs/delete/:id',BlogController.deleteBlog);
router.get('/user/blog',authUser,BlogController.getBlogByUser);

module.exports = router;