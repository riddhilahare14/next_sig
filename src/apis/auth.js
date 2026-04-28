import axios from "axios";

const api = axios.create({
  // baseURL: "http://localhost:5001/api/user"
  baseURL: process.env.NEXT_PUBLIC_USER_API
});

export const signupUser = async (formData) => {
  const { data } = await api.post("/signup", formData);
  return data;
};

export const loginUser = async (formData) => {
  const { data } = await api.post("/login", formData);
  return data;
};

export const logoutUser = async () => {
  localStorage.removeItem("token");
};
