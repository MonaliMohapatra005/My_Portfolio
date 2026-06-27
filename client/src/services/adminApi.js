import { api } from "./api";

const token = () => {
  try {
    return localStorage.getItem("admin_token");
  } catch {
    return null;
  }
};

export const adminAuthApi = {
  login: (payload) => api.post("/api/auth/login", payload),

  getAuthHeaders: () => {
    const t = token();
    if (!t) return {};
    return { Authorization: `Bearer ${t}` };
  }
};

