<script setup>
import { onMounted } from "vue";
import { useAuthStore } from "./store/auth.store";

const auth = useAuthStore();

onMounted(() => {
  if (auth.token && !auth.user) {
    auth.logout();
  }
});
</script>

<template>
  <router-view />
</template>
