<script setup>
import { onMounted, ref } from "vue";
import { api } from "../api/client";

const stats = ref({
  totalTasks: 0,
  completed: 0,
  pending: 0,
});

onMounted(async () => {
  const res = await api.get("/tasks/stats");
  stats.value = res.data;
});
</script>

<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-6">Dashboard</h1>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div class="card">
        <p class="text-gray-500">Total Tasks</p>
        <p class="text-3xl font-bold">{{ stats.totalTasks }}</p>
      </div>

      <div class="card">
        <p class="text-gray-500">Completed</p>
        <p class="text-3xl font-bold text-green-600">
          {{ stats.completed }}
        </p>
      </div>

      <div class="card">
        <p class="text-gray-500">Pending</p>
        <p class="text-3xl font-bold text-yellow-600">
          {{ stats.pending }}
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card {
  background: white;
  padding: 1.5rem;
  border-radius: 0.75rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}
</style>
