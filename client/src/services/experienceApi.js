import { api } from "./api";

export const experienceApi = {
  // Public
  getAll: () => api.get("/api/experiences"),

  // Admin
  admin: {
    getAll: () => api.get("/api/admin/experiences"),
    create: (payload) => api.post("/api/admin/experiences", payload),
    update: (id, payload) => api.put(`/api/admin/experiences/${id}`, payload),
    remove: (id) => api.delete(`/api/admin/experiences/${id}`)
  }
};

