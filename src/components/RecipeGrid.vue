<template>
  <div>
    <div class="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-1 sm:gap-2">
      <div
        v-for="(r, idx) in items"
        :key="r.cookName + idx"
        @click="$emit('toggle', r)"
        class="border rounded-sm px-2 py-1 bg-white shadow-sm flex items-center justify-center cursor-pointer text-[12px] sm:text-xs md:text-sm lg:text-base h-8 sm:h-10 md:h-11 lg:h-12 overflow-hidden"
        :class="{
          'ring-2 ring-blue-200 border-2 border-blue-500':
            isSelected && isSelected(r),
        }"
      >
        <div class="w-full text-center truncate">{{ r.cookName }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  type DishMapItem = { cookName: string; howDo: string };
  defineProps<{
    items: DishMapItem[];
    isSelected?: (r: DishMapItem) => boolean;
  }>();
</script>

<style scoped>
  /* grid sizing handled with Tailwind */
</style>
