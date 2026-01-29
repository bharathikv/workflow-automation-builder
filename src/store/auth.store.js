import { defineStore } from "pinia";

export const useAuthStore = defineStore("auth", {
  actions: {
    setAuth(token, user) {
      this.token = token;
      this.user = user;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
    },
    logout() {
      this.token = null;
      this.user = null;
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    },
  },

  state: () => ({
    token: localStorage.getItem("token"),
    user: JSON.parse(localStorage.getItem("user")),
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
  },
});
