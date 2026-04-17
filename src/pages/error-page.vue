<script setup lang="ts">
import useStore from "@/stores";

const store = useStore();
</script>

<template>
  <div class="w-full h-full flex flex-col justify-center items-center gap-2">
    <h1 class="text-6xl font-bold">Erro</h1>
    <button class="button-primary rounded-full" @click="store.page.value = 0">
      <span class="text-2xl p-2">Voltar</span>
    </button>
  </div>
</template>
