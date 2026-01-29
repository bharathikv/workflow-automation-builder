import { defineStore } from "pinia";
import { api, fileApi } from "./client";
import { useAuthStore } from "../store/auth.store";
import { success, error } from "../utils/toast";

export const useApiStore = defineStore("api", {
  actions: {
    async login(data) {
      const auth = useAuthStore();
      this.loading = true;
      this.errorMsg = null;
      try {
        const res = await api.post("/auth/login", data);
        auth.setAuth(res.data.token, res.data.user);
        return res.data;
      } catch (err) {
        this.errorMsg = err.response?.data?.message || "Something went wrong";
        error(this.errorMsg);
        throw err;
      } finally {
        this.loading = false;
      }
    },
    async register(data) {
      this.loading = true;
      try {
        const res = await api.post("/auth/register", data);
        return res.data;
      } finally {
        this.loading = false;
      }
    },
  },
  state: () => ({
    loading: false,
    error: null,
  }),
});
