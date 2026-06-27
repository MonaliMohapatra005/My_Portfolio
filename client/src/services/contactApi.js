import { api } from "./api";

export const contactApi = {
  send: (payload) => api.post("/api/contact", payload)
};

