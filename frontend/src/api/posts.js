import apiClient from './client';

export const postKeys = {
  all: ['posts'],
  detail: (id) => ['posts', id],
};

export async function fetchPosts() {
  const { data } = await apiClient.get('/posts');
  return data.data;
}

export async function fetchPostById(id) {
  const { data } = await apiClient.get(`/posts/${id}`);
  return data.data;
}

export async function createPost(payload) {
  const { data } = await apiClient.post('/posts', payload);
  return data.data;
}

export async function updatePost({ id, ...payload }) {
  const { data } = await apiClient.put(`/posts/${id}`, payload);
  return data.data;
}

export async function deletePost(id) {
  const { data } = await apiClient.delete(`/posts/${id}`);
  return data.data;
}
