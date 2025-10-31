<template>
  <div class="min-h-screen bg-gray-50 p-4 sm:p-6">
    <div
      class="max-w-6xl mx-auto bg-white rounded-xl shadow-md p-4 md:p-6 relative"
    >
      <h1 class="text-2xl font-bold mb-4 text-center text-gray-800">
        菜谱分类
      </h1>

      <div class="flex items-center justify-between mb-3">
        <button
          class="md:hidden inline-flex items-center justify-center w-9 h-9 rounded bg-blue-600 text-white"
          @click="drawerOpen = true"
          aria-label="打开类别"
        >
          <!-- 汉堡菜单图标 -->
          <svg
            class="w-5 h-5"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden
          >
            <path
              d="M4 6h16"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M4 12h16"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M4 18h16"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
      </div>

      <div class="flex flex-row gap-3 items-start">
        <!-- 分类列表（桌面） - 抽离为组件 -->
        <div
          class="hidden md:block w-36 md:w-48 bg-gray-50 rounded-l-md p-3 overflow-auto md:min-h-[70vh]"
        >
          <CategoryList
            :dishesTypes="dishesTypes"
            :selected="selectedType"
            @select="onCategorySelect"
          />
        </div>

        <!-- 小屏抽屉 -->
        <transition name="drawer">
          <div
            v-if="drawerOpen"
            class="fixed inset-0 z-40 flex"
            aria-hidden="false"
          >
            <div
              class="fixed inset-0 bg-black bg-opacity-50"
              @click="drawerOpen = false"
            ></div>
            <aside
              class="relative z-50 w-64 bg-white p-4 overflow-auto max-h-full rounded-r-md rounded-l-none md:rounded-md shadow-lg"
            >
              <div class="flex items-center justify-between mb-3">
                <h2 class="font-medium">类别</h2>
                <button
                  class="text-sm text-gray-600"
                  @click="drawerOpen = false"
                >
                  关闭
                </button>
              </div>
              <ul class="space-y-2">
                <li
                  v-for="type in dishesTypes"
                  :key="type + '-drawer'"
                  @click="selectAndClose(type)"
                  :title="type"
                  :class="{
                    'cursor-pointer p-2 rounded': true,
                    'bg-blue-600 text-white': selectedType === type,
                    'hover:bg-blue-50': selectedType !== type,
                  }"
                >
                  <span class="truncate whitespace-nowrap overflow-hidden">{{
                    type
                  }}</span>
                </li>
              </ul>
            </aside>
          </div>
        </transition>

        <!-- 菜谱列表 -->
        <main class="flex-1 min-w-0">
          <div class="flex items-center justify-between gap-3 mb-3">
            <h2 class="text-lg font-semibold">
              {{ selectedType || '请选择类别' }}
            </h2>

            <div class="flex items-center gap-2">
              <div class="flex flex-row items-center gap-2">
                <!-- 搜索功能已注释（临时隐藏）
                <button
                  class="sm:hidden inline-flex items-center justify-center w-9 h-9 rounded bg-white border text-gray-600"
                  @click="searchModalOpen = true"
                  aria-label="打开搜索"
                >
                  ...
                </button>

                <input
                  v-model="searchTerm"
                  type="search"
                  placeholder="搜索菜谱"
                  class="hidden sm:block px-2 py-1 border rounded text-sm w-40 md:w-56"
                />
                -->

                <div class="text-sm text-gray-500">
                  共 {{ recipes.length }} 个相关菜谱
                </div>
                <!-- 浮动抽取按钮（页面底部右下角） -->
                <div
                  class="fixed md:absolute bottom-6 right-6 z-30 md:z-50 flex items-center gap-3"
                >
                  <button
                    class="px-3 py-2 bg-red-500 text-white rounded-full shadow hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm"
                    @click="menuStore.clearSelectedCookBooks()"
                    :disabled="menuStore.selectedCookBooks.length === 0"
                    aria-label="清空选中菜谱"
                    title="清空当前已选中的所有菜谱"
                  >
                    清空选中
                  </button>

                  <button
                    class="px-4 py-2 bg-green-600 text-white rounded-full shadow-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    @click="goToDraw"
                    :disabled="menuStore.selectedCookBooks.length === 0"
                    aria-label="去抽取菜谱"
                    title="前往抽取菜谱（需先选中至少一个菜谱）"
                  >
                    去抽取菜谱
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- 固定高度滚动区域 -->
          <div class="sm:max-h-[60vh] max-h-[39vh] overflow-auto">
            <RecipeGrid
              :items="recipes"
              :isSelected="isSelected"
              @toggle="toggleSelect"
            />
          </div>
          <!-- 小屏搜索模态已注释（隐藏）
          <SearchModal
            :open="searchModalOpen"
            :searchTerm="searchTerm"
            @close="searchModalOpen = false"
            @update:searchTerm="onUpdateSearchTerm"
          />
          -->
        </main>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, computed } from 'vue';
  import { useRouter } from 'vue-router';
  import { useCookBookStore } from '@/store/useCookBookStore';
  import { v4 as uuidv4 } from 'uuid';
  import { dishMap, dishesTypes } from '@/utils/cookBook';
  import { ColorManager } from '@/utils/colors';
  import CategoryList from '@/components/CategoryList.vue';
  import RecipeGrid from '@/components/RecipeGrid.vue';

  const menuStore = useCookBookStore();
  const cm = new ColorManager();

  const router = useRouter();
  const selectedType = ref<string>(dishesTypes[0] ?? '');
  const drawerOpen = ref(false);

  type DishMapItem = { cookName: string; howDo: string };

  const recipes = computed(() => {
    if (!selectedType.value) return [] as DishMapItem[];
    return dishMap.get(selectedType.value) ?? [];
  });

  // 搜索相关状态已注释（临时隐藏搜索）
  // const searchTerm = ref('');
  // const searchModalOpen = ref(false);
  // const searchInputRef = ref<HTMLInputElement | null>(null);

  // watch(searchModalOpen, async (open) => {
  //   if (open) {
  //     await nextTick();
  //     searchInputRef.value?.focus();
  //   }
  // });

  // 搜索逻辑已注释，当前页面展示全部菜谱
  // const filteredRecipes = computed(() => {
  //   const kw = searchTerm.value.trim().toLowerCase();
  //   if (!kw) return recipes.value;
  //   return recipes.value.filter((r) => r.cookName.toLowerCase().includes(kw));
  // });

  function onCategorySelect(t: string) {
    selectedType.value = t;
  }

  // 引用以避免某些静态检查器误报“未使用”（函数在模板中被调用）
  void [onCategorySelect];

  function isSelected(r: DishMapItem) {
    return menuStore.selectedCookBooks.some((c) => c.name === r.cookName);
  }

  function toggleSelect(r: DishMapItem) {
    const existing = menuStore.selectedCookBooks.find(
      (c) => c.name === r.cookName,
    );
    if (existing) {
      menuStore.deselectCookBook(existing.id);
      return;
    }

    const newItem = {
      id: uuidv4(),
      name: r.cookName,
      color: cm.getUniqueColor(),
    };
    menuStore.setSelectedCookBooks([
      ...(menuStore.selectedCookBooks || []),
      newItem,
    ]);
  }

  function selectAndClose(type: string) {
    selectedType.value = type;
    drawerOpen.value = false;
  }

  function goToDraw() {
    router.push({ path: '/draw' });
  }
</script>

<style scoped>
  /* 抽屉遮罩 + 侧滑动画 */
  .drawer-enter-active,
  .drawer-leave-active {
    transition: opacity 260ms ease;
  }
  .drawer-enter-from,
  .drawer-leave-to {
    opacity: 0;
  }
  .drawer-enter-to,
  .drawer-leave-from {
    opacity: 1;
  }
  .drawer-enter-active aside,
  .drawer-leave-active aside {
    transition: transform 320ms cubic-bezier(0.2, 0.8, 0.2, 1);
  }
  .drawer-enter-from aside {
    transform: translateX(-110%);
  }
  .drawer-enter-to aside {
    transform: translateX(0);
  }
  .drawer-leave-from aside {
    transform: translateX(0);
  }
  .drawer-leave-to aside {
    transform: translateX(-110%);
  }

  /* 模态淡入 + 更柔和的面板入场动画 */
  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 360ms cubic-bezier(0.25, 0.1, 0.25, 1);
  }
  .fade-enter-from,
  .fade-leave-to {
    opacity: 0;
  }
  .fade-enter-to,
  .fade-leave-from {
    opacity: 1;
  }

  .fade-enter-active .modal-panel,
  .fade-leave-active .modal-panel {
    transition: transform 420ms cubic-bezier(0.22, 0.12, 0.12, 1),
      opacity 420ms ease;
    will-change: transform, opacity;
  }
  .fade-enter-from .modal-panel {
    transform: translateY(-6px) scale(0.995);
    opacity: 0;
  }
  .fade-enter-to .modal-panel {
    transform: translateY(0) scale(1);
    opacity: 1;
  }
  .fade-leave-from .modal-panel {
    transform: translateY(0) scale(1);
    opacity: 1;
  }
  .fade-leave-to .modal-panel {
    transform: translateY(-4px) scale(0.995);
    opacity: 0;
  }
</style>
*** End Patch
