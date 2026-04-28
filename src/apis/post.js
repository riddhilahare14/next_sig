import axios from "axios";

const api = axios.create({
  // baseURL: "http://localhost:5001/api/post",
  baseURL: process.env.NEXT_PUBLIC_POST_API
});

// Attach token from localStorage if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers["auth-token"] = token;
  }
  return config;
});

// Create a new post
export const createPost = async (content) => {
  const { data } = await api.post("/post", { content });
  return data;
};

// Get all public posts
export const getAllPosts = async () => {
  const { data } = await api.get("/tweets");
  return data;
};

// Get your own posts
export const getYourPosts = async () => {
  const { data } = await api.get("/yourtweets");
  return data;
};

// Like a post
export const likePost = async (postId) => {
  const { data } = await api.post(`/like/${postId}`);
  return data;
};

// Update a post
export const updatePost = async (postId, newContent) => {
  const { data } = await api.put(`/update/${postId}`, { content: newContent });
  return data;
};

// Delete a post
export const deletePost = async (postId) => {
  const { data } = await api.delete(`/delete/${postId}`);
  return data;
};
