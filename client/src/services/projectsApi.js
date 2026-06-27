import { api } from "./api";

export const projectsApi = {
  // Public
  getAll: () => api.get("/api/projects"),

  // Admin
  admin: {
    getAll: () => api.get("/api/admin/projects"),
    create: (payload) => api.post("/api/admin/projects", payload),
    update: (id, payload) => api.put(`/api/admin/projects/${id}`, payload),
    remove: (id) => api.delete(`/api/admin/projects/${id}`)
  }
};

