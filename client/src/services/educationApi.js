import { api } from "./api";

export const educationApi = {
  // Public
  getAll: () => api.get("/api/education"),

  // Admin
  admin: {
    getAll: () => api.get("/api/admin/education"),
    create: (payload) => api.post("/api/admin/education", payload),
    update: (id, payload) => api.put(`/api/admin/education/${id}`, payload),
    remove: (id) => api.delete(`/api/admin/education/${id}`)
  }
};

