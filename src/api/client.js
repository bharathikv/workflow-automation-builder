import axios from "axios";
import { useAuthStore } from "../store/auth.store";

const baseURL = "http://localhost:5000/api";

const attachAuthToken = (config) => {
  const auth = useAuthStore();
  if (auth.token) {
    config.headers.Authorization = `Bearer ${auth.token}`;
  }
  return config;
};

const handleAuthError = (error) => {
  if (error.response?.status === 401) {
    const auth = useAuthStore();
    auth.logout();
  }
  return Promise.reject(error);
};

const api = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(attachAuthToken);
api.interceptors.response.use((res) => res, handleAuthError);

const fileApi = axios.create({
  baseURL,
});

fileApi.interceptors.request.use(attachAuthToken);
fileApi.interceptors.response.use((res) => res, handleAuthError);

export { api, fileApi };
