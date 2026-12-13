import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const getProducts = async () => {
  const response = await API.get("/products");

  return response.data.products || response.data;
};

export const getProduct = async (id) => {
  const response = await API.get(`/products/${id}`);

  return response.data.product || response.data;
};

export default API;