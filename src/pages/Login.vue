<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
      <h2 class="text-2xl font-bold text-center mb-6">Login</h2>

      <form @submit.prevent="submitLogin" class="space-y-4">
        <input
          v-model="email"
          type="email"
          placeholder="Email"
          class="input"
          required
        />

        <input
          v-model="password"
          type="password"
          placeholder="Password"
          class="input"
          required
        />

        <button
          type="submit"
          :disabled="apiStore.loading"
          class="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
        >
          {{ apiStore.loading ? "Logging in..." : "Login" }}
        </button>
      </form>

      <p class="text-sm text-center mt-4">
        Don’t have an account?
        <router-link to="/register" class="text-blue-600 font-medium">
          Register
        </router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useApiStore } from "../api/api.store";
import { success, error } from "../utils/toast";
import { useRouter } from "vue-router";

const email = ref("");
const password = ref("");
const errorMsg = ref("");

const router = useRouter();
const apiStore = useApiStore();

const submitLogin = async () => {
  try {
    const data = {
      email: email.value,
      password: password.value,
    };
    const res = await apiStore.login(data);
    if (res) {
      success(res.message || "Logged in successfully");
      router.push("/");
    }
  } catch (err) {
    console.log("err:", err);
    errorMsg.value = "Invalid credentials";
  }
};
</script>

<style scoped>
.input {
  width: 100%;
  padding: 0.6rem 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  outline: none;
}
.input:focus {
  border-color: #2563eb;
}
</style>
