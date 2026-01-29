<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { api } from "../api/client";

const route = useRoute();
const router = useRouter();

const task = ref(null);
const status = ref("");

onMounted(async () => {
  const res = await api.get(`/tasks/${route.params.id}`);
  task.value = res.data;
  status.value = task.value.status;
});

const updateStatus = async () => {
  await api.patch(`/tasks/${route.params.id}/status`, {
    status: status.value,
  });
  router.push("/tasks");
};
</script>

<template>
  <div class="p-6 max-w-xl mx-auto">
    <h1 class="text-2xl font-bold mb-2">Update Task Status</h1>

    <p class="text-gray-600 mb-4">
      {{ task?.title }}
    </p>

    <select v-model="status" class="input mb-4">
      <option value="pending">Pending</option>
      <option value="in_progress">In Progress</option>
      <option value="completed">Completed</option>
    </select>

    <button @click="updateStatus" class="btn-primary w-full">
      Update Status
    </button>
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
  background: #16a34a;
  color: white;
  padding: 0.6rem;
  border-radius: 0.5rem;
}
</style>
