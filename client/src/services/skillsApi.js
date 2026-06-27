import { api } from "./api";

export const skillsApi = {
  // Public
  getAll: () => api.get("/api/skills"),

  // Admin
  admin: {
    getAll: () => api.get("/api/admin/skills"),
    create: (payload) => api.post("/api/admin/skills", payload),
    update: (id, payload) => api.put(`/api/admin/skills/${id}`, payload),
    remove: (id) => api.delete(`/api/admin/skills/${id}`)
  }
};

