<template>
  <div class="min-h-screen bg-gray-50 flex flex-col">
    <!-- 顶部导航 -->
    <header
      class="w-full p-4 flex justify-between items-center bg-white shadow-sm"
    >
      <button
        class="w-10 h-10 flex items-center justify-center bg-blue-600 text-white rounded-full text-lg transition-all hover:bg-blue-700 active:scale-95 shadow-md"
        @click="handleBack"
        title="返回修改菜谱"
      >
        ←
      </button>
      <div></div>
      <!-- 占位元素，保持对称 -->
      <div></div>
      <!-- 占位元素，保持对称 -->
    </header>

    <!-- 主内容区 -->
    <main
      class="flex-1 flex flex-col items-center justify-start p-6 max-w-3xl mx-auto w-full"
    >
      <h1
        class="text-2xl font-bold mb-10 text-center text-gray-800 tracking-wide"
      >
        开始选取
      </h1>

      <!-- 保持转盘样式不变 -->
      <div class="w-full max-w-md flex justify-center mb-12">
        <LuckyDraw :diameter="diameter" :is-auto-start="false" />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
  import { computed, ref, onMounted } from 'vue';
  import { useRouter } from 'vue-router';
  import { useCookBookStore } from '@/store/useCookBookStore';
  import LuckyDraw from '@/components/LuckyDraw.vue';
  import { isMobile } from '@/utils/responsive';

  const router = useRouter();
  const menuStore = useCookBookStore();
  const isM = ref(false);

  // 响应式直径
  const diameter = computed(() => (isM.value ? '100vw' : '800px'));

  // 返回修改菜谱
  const handleBack = () => {
    router.push('/');
  };

  onMounted(() => {
    if (menuStore.cookBooks.length === 0) {
      router.push('/');
      return;
    }
    isM.value = isMobile();

    // 添加窗口大小变化监听
    const handleResize = () => {
      isM.value = isMobile();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  });
</script>
