import axios from "axios";

const BASE_URL = "https://itemmanager-production-61fa.up.railway.app/api/items";

const api = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});

export const getItems = () => api.get("/");
export const getItem = (id) => api.get(`/${id}`);
export const createItem = (data) => api.post("/", data);
export const updateItem = (id, data) => api.put(`/${id}`, data);
export const deleteItem = (id) => api.delete(`/${id}`);