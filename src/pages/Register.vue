<script setup>
import { reactive } from "vue";
import { useRouter } from "vue-router";
import { useApiStore } from "../api/api.store";
import { useAuthStore } from "../store/auth.store";

const router = useRouter();
const apiStore = useApiStore();
const authStore = useAuthStore();

const form = reactive({
  name: "",
  email: "",
  password: "",
});

const submitRegister = async () => {
  try {
    const data = await apiStore.register(form);
    authStore.setAuth(data.token, data.user);
    router.push("/dashboard");
  } catch (err) {
    // error toast already handled in apiStore
  }
};
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
      <h2 class="text-2xl font-bold text-center mb-6">Create Account</h2>

      <form @submit.prevent="submitRegister" class="space-y-4">
        <input
          v-model="form.name"
          type="text"
          placeholder="Full Name"
          class="input"
          required
        />

        <input
          v-model="form.email"
          type="email"
          placeholder="Email"
          class="input"
          required
        />

        <input
          v-model="form.password"
          type="password"
          placeholder="Password"
          class="input"
          required
        />

        <button
          type="submit"
          :disabled="apiStore.loading"
          class="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          {{ apiStore.loading ? "Creating account..." : "Register" }}
        </button>
      </form>

      <p class="text-sm text-center mt-4">
        Already have an account?
        <router-link to="/login" class="text-blue-600 font-medium">
          Login
        </router-link>
      </p>
    </div>
  </div>
</template>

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
