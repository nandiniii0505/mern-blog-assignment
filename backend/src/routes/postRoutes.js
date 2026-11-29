import { Router } from 'express';
import {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
} from '../controllers/postController.js';

const router = Router();

router.route('/').get(getAllPosts).post(createPost);
router.route('/:id').get(getPostById).put(updatePost).delete(deletePost);

export default router;
