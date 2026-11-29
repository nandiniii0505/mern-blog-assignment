import { describe, it, afterEach, mock } from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import request from 'supertest';
import app from '../src/app.js';
import Post from '../src/models/Post.js';

describe('Health Check Endpoint', () => {
  it('GET /api/health returns 200 and service metadata', async () => {
    const res = await request(app).get('/api/health');

    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.status, 'ok');
    assert.ok(res.body.timestamp);
  });
});

describe('Post Model Schema Validation', () => {
  it('validates a complete blog post with timestamps enabled', () => {
    const post = new Post({
      title: 'Understanding the MERN Stack',
      content: 'MongoDB, Express, React, and Node.js work together cleanly.',
      author: 'Nandini Mishra',
    });

    const validationError = post.validateSync();
    assert.equal(validationError, undefined);
    assert.equal(Post.schema.options.timestamps, true);
  });

  it('rejects missing required fields and short inputs', () => {
    const emptyPost = new Post({});
    const emptyErr = emptyPost.validateSync();
    assert.ok(emptyErr.errors.title);
    assert.ok(emptyErr.errors.content);
    assert.ok(emptyErr.errors.author);

    const shortPost = new Post({
      title: 'Hi',
      content: 'Too short',
      author: 'A',
    });
    const shortErr = shortPost.validateSync();
    assert.ok(shortErr.errors.title);
    assert.ok(shortErr.errors.content);
    assert.ok(shortErr.errors.author);
  });
});

describe('Posts REST API Endpoints', () => {
  const validId = new mongoose.Types.ObjectId().toString();
  const samplePost = {
    _id: validId,
    title: 'Getting Started with React Query',
    content: 'TanStack Query simplifies server state management in React apps.',
    author: 'Nandini Mishra',
    createdAt: '2026-11-29T09:00:00.000Z',
    updatedAt: '2026-11-29T09:00:00.000Z',
  };

  afterEach(() => {
    mock.restoreAll();
  });

  it('GET /api/posts returns all posts', async () => {
    mock.method(Post, 'find', () => ({
      sort: async () => [samplePost],
    }));

    const res = await request(app).get('/api/posts');

    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.count, 1);
    assert.equal(res.body.data[0].title, samplePost.title);
  });

  it('GET /api/posts/:id returns 400 for invalid ObjectId', async () => {
    const res = await request(app).get('/api/posts/not-an-id');

    assert.equal(res.status, 400);
    assert.equal(res.body.success, false);
    assert.equal(res.body.message, 'Invalid post ID format');
  });

  it('GET /api/posts/:id returns 404 when post does not exist', async () => {
    mock.method(Post, 'findById', async () => null);

    const res = await request(app).get(`/api/posts/${validId}`);

    assert.equal(res.status, 404);
    assert.equal(res.body.success, false);
  });

  it('GET /api/posts/:id returns 200 when post exists', async () => {
    mock.method(Post, 'findById', async () => samplePost);

    const res = await request(app).get(`/api/posts/${validId}`);

    assert.equal(res.status, 200);
    assert.equal(res.body.data._id, validId);
  });

  it('POST /api/posts returns 400 when required fields are missing', async () => {
    const res = await request(app).post('/api/posts').send({ title: '' });

    assert.equal(res.status, 400);
    assert.equal(res.body.success, false);
    assert.ok(Array.isArray(res.body.details));
  });

  it('POST /api/posts creates a new post and returns 201', async () => {
    mock.method(Post, 'create', async (input) => ({
      _id: validId,
      ...input,
      createdAt: samplePost.createdAt,
      updatedAt: samplePost.updatedAt,
    }));

    const res = await request(app).post('/api/posts').send({
      title: samplePost.title,
      content: samplePost.content,
      author: samplePost.author,
    });

    assert.equal(res.status, 201);
    assert.equal(res.body.success, true);
    assert.equal(res.body.data.title, samplePost.title);
  });

  it('PUT /api/posts/:id updates an existing post', async () => {
    mock.method(Post, 'findByIdAndUpdate', async (_id, input) => ({
      ...samplePost,
      ...input,
    }));

    const res = await request(app).put(`/api/posts/${validId}`).send({
      title: 'Updated Title',
      content: 'Updated blog post content that is sufficiently long.',
      author: 'Nandini Mishra',
    });

    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.data.title, 'Updated Title');
  });

  it('DELETE /api/posts/:id removes an existing post', async () => {
    mock.method(Post, 'findByIdAndDelete', async () => samplePost);

    const res = await request(app).delete(`/api/posts/${validId}`);

    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.data.id, validId);
  });

  it('returns 404 JSON for unknown routes', async () => {
    const res = await request(app).get('/api/unknown');

    assert.equal(res.status, 404);
    assert.equal(res.body.success, false);
  });
});
