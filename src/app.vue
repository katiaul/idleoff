<script setup lang="ts">
import { computed } from "vue";
import useStore from "./stores";
import usePages from "./pages";
import ErrorPage from "./pages/error-page.vue";

const store = useStore();
const pages = usePages();

const page = computed(() => {
  return pages[store.page.value] || ErrorPage;
});
</script>

<template>
  <div class="w-screen h-screen">
    <component :is="page" />
  </div>
</template>
