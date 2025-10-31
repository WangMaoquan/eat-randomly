<template>
  <router-view />
</template>

<script setup lang="ts">
  import { onMounted } from 'vue';
  import { v4 as uuidv4 } from 'uuid';
  import { dishMap } from '@/utils/cookBook';
  import { useCookBookStore } from '@/store/useCookBookStore';
  import { ColorManager } from '@/utils/colors';
  import type { CookBookItem } from '@/types';

  // 在应用挂载时初始化全量菜谱数据到 store
  onMounted(() => {
    const store = useCookBookStore();
    const cm = new ColorManager();

    const items: CookBookItem[] = [];
    for (const [, arr] of dishMap) {
      for (const it of arr) {
        items.push({
          id: uuidv4(),
          name: it.cookName,
          color: cm.getUniqueColor(),
        });
      }
    }

    store.setCookBooks(items);
  });
</script>
