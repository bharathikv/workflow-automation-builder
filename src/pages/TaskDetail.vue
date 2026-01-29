<script setup>
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import { api } from "../api/client";

const route = useRoute();
const task = ref(null);
const aiSuggestion = ref("");
const loadingAI = ref(false);

onMounted(async () => {
  const res = await api.get(`/tasks/${route.params.id}`);
  task.value = res.data;
});

const getAISuggestion = async () => {
  loadingAI.value = true;
  const res = await api.post("/ai/suggest", {
    task: task.value,
  });
  aiSuggestion.value = res.data.suggestion;
  loadingAI.value = false;
};
</script>

<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-2">{{ task?.title }}</h1>
    <p class="text-gray-600 mb-6">{{ task?.description }}</p>

    <button
      @click="getAISuggestion"
      class="bg-purple-600 text-white px-4 py-2 rounded-lg"
    >
      {{ loadingAI ? "Analyzing..." : "Get AI Suggestion" }}
    </button>

    <div v-if="aiSuggestion" class="mt-4 ai-box">
      <h3 class="font-semibold mb-2">AI Recommendation</h3>
      <p>{{ aiSuggestion }}</p>
    </div>
  </div>
</template>

<style scoped>
.ai-box {
  background: #f5f3ff;
  padding: 1rem;
  border-radius: 0.5rem;
}
</style>
