<template>
  <transition name="fade">
    <div
      v-if="props.open"
      class="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4"
    >
      <div
        class="absolute inset-0 bg-black bg-opacity-40"
        @click="emit('close')"
      ></div>

      <div
        class="relative z-10 modal-panel w-full max-w-md bg-white rounded-md shadow-lg p-4"
      >
        <div class="flex items-center gap-2 mb-3">
          <input
            ref="inputRef"
            :value="props.searchTerm"
            @input="onInput"
            type="search"
            placeholder="搜索菜谱"
            class="flex-1 px-3 py-2 border rounded"
          />
          <button class="text-sm text-gray-600" @click="emit('close')">
            关闭
          </button>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup lang="ts">
  import { ref, watch, nextTick, defineEmits, defineProps } from 'vue';

  const props = defineProps<{ open: boolean; searchTerm: string }>();
  const emit = defineEmits<{
    (e: 'close'): void;
    (e: 'update:searchTerm', v: string): void;
  }>();

  const inputRef = ref<HTMLInputElement | null>(null);

  watch(
    () => props.open,
    async (v) => {
      if (v) {
        await nextTick();
        inputRef.value?.focus();
      }
    },
  );

  function onInput(e: Event) {
    const val = (e.target as HTMLInputElement)?.value ?? '';
    emit('update:searchTerm', val);
  }
</script>

<style scoped>
  /* keep modal transition styles in parent view's stylesheet */
</style>
