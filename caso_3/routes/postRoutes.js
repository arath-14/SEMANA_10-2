const express = require('express');
const router = express.Router();
const PostController = require('../controllers/postController');

router.post('/posts', PostController.create);
router.get('/posts', PostController.getAll);

module.exports = router;