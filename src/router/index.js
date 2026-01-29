import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "../store/auth.store";

import Login from "..//pages/Login.vue";
import Dashboard from "..//pages/Dashboard.vue";

const routes = [
  { path: "/login", component: Login },
  { path: "/", component: Dashboard, meta: { requiresAuth: true } },
  {
    path: "/register",
    component: () => import("..//pages/Register.vue"),
  },
  {
    path: "/tasks/new",
    component: () => import("..//pages/TaskCreate.vue"),
  },
  {
    path: "/tasks/:id/status",
    component: () => import("..//pages/TaskStatus.vue"),
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const auth = useAuthStore();
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    next("/login");
  } else {
    next();
  }
});

export default router;
