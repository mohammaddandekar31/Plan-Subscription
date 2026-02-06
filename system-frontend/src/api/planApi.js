import axios from "./axios";

export const getAllPlans = () =>
  axios.get("/api/plan/get").then(res => res.data);

export const createPlan = (data) =>
  axios.post("/api/plan/add", data).then(res => res.data);

export const updatePlan = (id, data) =>
  axios.put(`/api/plan/${id}`, data).then(res => res.data);

export const deletePlan = (id) =>
  axios.delete(`/api/plan/${id}`);
