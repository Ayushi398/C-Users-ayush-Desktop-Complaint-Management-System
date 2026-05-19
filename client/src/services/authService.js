import api from "./api";

export const signupUser = (payload) => api.post("/auth/signup", payload).then((res) => res.data);
export const loginUser = (payload) => api.post("/auth/login", payload).then((res) => res.data);

