<template>
  <div class="p-0 overflow-auto">
    <h2 class="font-medium mb-3 text-sm">类别</h2>
    <ul class="space-y-1">
      <li
        v-for="type in dishesTypes"
        :key="type"
        @click="$emit('select', type)"
        :title="type"
        :class="{
          'cursor-pointer h-10 flex items-center px-3 rounded-md': true,
          'bg-blue-600 text-white': selected === type,
          'hover:bg-gray-100': selected !== type,
        }"
      >
        <span class="truncate whitespace-nowrap overflow-hidden">{{
          type
        }}</span>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
  defineProps<{ dishesTypes: string[]; selected: string }>();
</script>

<style scoped>
  /* nothing special; keep styling via Tailwind classes */
</style>
