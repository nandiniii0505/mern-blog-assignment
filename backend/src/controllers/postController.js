import mongoose from 'mongoose';
import Post from '../models/Post.js';
import { ApiError } from '../middleware/errorHandler.js';

/**
 * Ensures the provided route parameter is a valid MongoDB ObjectId.
 */
function assertValidObjectId(id) {
  if (!mongoose.isValidObjectId(id)) {
    throw new ApiError(400, 'Invalid post ID format');
  }
}

/**
 * Extracts and validates the allowed blog post fields from the request body.
 */
function extractPostInput(body) {
  if (!body || typeof body !== 'object') {
    throw new ApiError(400, 'Request body is required');
  }

  const title = typeof body.title === 'string' ? body.title.trim() : '';
  const content = typeof body.content === 'string' ? body.content.trim() : '';
  const author = typeof body.author === 'string' ? body.author.trim() : '';

  const errors = [];
  if (!title) errors.push('Title is required');
  if (!content) errors.push('Content is required');
  if (!author) errors.push('Author name is required');

  if (errors.length > 0) {
    throw new ApiError(400, errors[0], errors);
  }

  return { title, content, author };
}

/**
 * GET /api/posts
 * Returns all blog posts sorted from newest to oldest.
 */
export async function getAllPosts(_req, res, next) {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: posts.length,
      data: posts,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/posts/:id
 * Returns a single blog post by ID.
 */
export async function getPostById(req, res, next) {
  try {
    const { id } = req.params;
    assertValidObjectId(id);

    const post = await Post.findById(id);
    if (!post) {
      throw new ApiError(404, 'Blog post not found');
    }

    res.status(200).json({
      success: true,
      data: post,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * POST /api/posts
 * Creates and persists a new blog post.
 */
export async function createPost(req, res, next) {
  try {
    const input = extractPostInput(req.body);
    const post = await Post.create(input);

    res.status(201).json({
      success: true,
      message: 'Blog post created successfully',
      data: post,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * PUT /api/posts/:id
 * Updates an existing blog post by ID.
 */
export async function updatePost(req, res, next) {
  try {
    const { id } = req.params;
    assertValidObjectId(id);

    const input = extractPostInput(req.body);
    const post = await Post.findByIdAndUpdate(id, input, {
      new: true,
      runValidators: true,
    });

    if (!post) {
      throw new ApiError(404, 'Blog post not found');
    }

    res.status(200).json({
      success: true,
      message: 'Blog post updated successfully',
      data: post,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * DELETE /api/posts/:id
 * Deletes a blog post by ID.
 */
export async function deletePost(req, res, next) {
  try {
    const { id } = req.params;
    assertValidObjectId(id);

    const post = await Post.findByIdAndDelete(id);
    if (!post) {
      throw new ApiError(404, 'Blog post not found');
    }

    res.status(200).json({
      success: true,
      message: 'Blog post deleted successfully',
      data: { id: post._id },
    });
  } catch (error) {
    next(error);
  }
}
