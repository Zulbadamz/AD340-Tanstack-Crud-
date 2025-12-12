import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com/posts";

export const fetchPosts = async (userId) => {
  const { data } = await axios.get(API_URL, {
    params: userId ? { userId } : {},
  });
  return data;
};

export const createPost = async (post) => {
  const { data } = await axios.post(API_URL, post);
  return data;
};

export const updatePost = async (post) => {
  const { data } = await axios.put(`${API_URL}/${post.id}`, post);
  return data;
};

export const patchPostTitle = async ({ id, title }) => {
  const { data } = await axios.patch(`${API_URL}/${id}`, { title });
  return data;
};

export const deletePost = async (id) => {
  await axios.delete(`${API_URL}/${id}`);
};
