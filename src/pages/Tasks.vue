<script setup>
import { onMounted, ref } from "vue";
import { api } from "../api/client";

const tasks = ref([]);
const loading = ref(false);

const fetchTasks = async () => {
  loading.value = true;
  const res = await api.get("/tasks");
  tasks.value = res.data;
  loading.value = false;
};

onMounted(fetchTasks);
</script>

<template>
  <div class="p-6">
    <div class="flex justify-between items-center mb-4">
      <h1 class="text-2xl font-bold">Tasks</h1>
      <router-link
        :to="`/tasks/${task._id}/status`"
        class="text-sm text-green-600"
      >
        Change Status
      </router-link>
    </div>

    <div v-if="loading">Loading...</div>

    <div v-else class="space-y-3">
      <div v-for="task in tasks" :key="task._id" class="task-card">
        <div>
          <h3 class="font-semibold">{{ task.title }}</h3>
          <p class="text-sm text-gray-500">{{ task.status }}</p>
        </div>

        <router-link :to="`/tasks/${task._id}`" class="text-blue-600">
          View
        </router-link>
      </div>
    </div>
  </div>
</template>

<style scoped>
.task-card {
  background: white;
  padding: 1rem;
  border-radius: 0.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
