<script setup>
import { reactive } from "vue";
import { useRouter } from "vue-router";
import { api } from "../api/client";

const router = useRouter();

const form = reactive({
  title: "",
  description: "",
  priority: "medium",
});

const createTask = async () => {
  await api.post("/tasks", form);
  router.push("/tasks");
};
</script>

<template>
  <div class="p-6 max-w-xl mx-auto">
    <h1 class="text-2xl font-bold mb-4">Create Task</h1>

    <form @submit.prevent="createTask" class="space-y-4">
      <input
        v-model="form.title"
        placeholder="Task title"
        class="input"
        required
      />

      <textarea
        v-model="form.description"
        placeholder="Task description"
        class="input"
        rows="4"
      />

      <select v-model="form.priority" class="input">
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <button class="btn-primary w-full">
        Create Task
      </button>
    </form>
  </div>
</template>

<style scoped>
.input {
  width: 100%;
  padding: 0.6rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
}
.btn-primary {
  background: #2563eb;
  color: white;
  padding: 0.6rem;
  border-radius: 0.5rem;
}
</style>
