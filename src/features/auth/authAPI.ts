import axios from "axios";
const API_BASE_URL = "http://localhost:5000/users";

//!: get user
export const getUsers = async () => {
  const res = await axios.get(API_BASE_URL);
  return res.data;
};
//!: create user
export const createUsers = async (data: {
  email: string;
  password: string;
}) => {
  const res = await axios.post(API_BASE_URL, data);
  return res.data;
};
