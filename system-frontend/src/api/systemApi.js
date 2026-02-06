import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:62443",
});

// ================= SYSTEMS =================
export const fetchSystems = () => API.get("/api/system/get");

export const createSystem = (data) =>
  API.post("/api/system/add", data);

export const updateSystem = (id, data) =>
  API.put(`/api/system/${id}`, data);

export const deleteSystem = (id) =>
  API.delete(`/api/system/${id}`);

// ================= FEATURES =================
export const fetchFeatures = () =>
  API.get("/api/feature/get");

export const fetchAdditionalFeatures = () =>
  API.get("/api/additional-feature/get");
