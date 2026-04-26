import axios from "axios";

// TODO (Lab Task - Deployment): Change this to your deployed backend URL
// Example: const BASE_URL = "https://your-app.onrender.com/api/items";
// For local development, the proxy in package.json handles routing to localhost:5000

const BASE_URL =
  process.env.REACT_APP_API_URL
    ? `${process.env.REACT_APP_API_URL}/api/items`
    : "/api/items";

const api = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});

export const getItems = () => api.get("/");
export const getItem = (id) => api.get(`/${id}`);
export const createItem = (data) => api.post("/", data);
export const updateItem = (id, data) => api.put(`/${id}`, data);
export const deleteItem = (id) => api.delete(`/${id}`);
