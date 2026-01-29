<script setup>
import { ref } from "vue";
import { api } from "../api/client";

const steps = ref([{ action: "", condition: "" }]);

const addStep = () => {
  steps.value.push({ action: "", condition: "" });
};

const saveWorkflow = async () => {
  await api.post("/workflows", { steps: steps.value });
};
</script>

<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-4">Workflow Automation</h1>

    <div
      v-for="(step, index) in steps"
      :key="index"
      class="workflow-step"
    >
      <input
        v-model="step.condition"
        placeholder="Condition (e.g. task overdue)"
        class="input"
      />
      <input
        v-model="step.action"
        placeholder="Action (e.g. send reminder)"
        class="input"
      />
    </div>

    <button @click="addStep" class="btn-secondary">
      + Add Step
    </button>

    <button @click="saveWorkflow" class="btn-primary ml-2">
      Save Workflow
    </button>
  </div>
</template>

<style scoped>
.workflow-step {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}
.input {
  flex: 1;
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 0.375rem;
}
.btn-primary {
  background: #2563eb;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
}
.btn-secondary {
  background: #e5e7eb;
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
}
</style>
