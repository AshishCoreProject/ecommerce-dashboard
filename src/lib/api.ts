// src/lib/api.ts
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4000/api/products", // Replace with your backend URL
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
