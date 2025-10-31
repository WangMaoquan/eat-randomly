import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { CookBookItem, PartialCookBookItem } from '@/types';
import { v4 as uuidv4 } from 'uuid';

export const useCookBookStore = defineStore('Cook-book', () => {
  // 使用泛型指定菜谱数组类型
  const cookBooks = ref<CookBookItem[]>([]);
  // 当前选中的菜谱数组（可为空数组表示未选中）
  const selectedCookBooks = ref<CookBookItem[]>([]);

  // 添加菜谱项
  function addCookBook(item: PartialCookBookItem) {
    const newItem: CookBookItem = {
      ...item,
      id: uuidv4(),
    };
    cookBooks.value.push(newItem);
    return newItem;
  }

  // 删除菜谱项
  function removeCookBook(id: string) {
    const index = cookBooks.value.findIndex((p) => p.id === id);
    if (index !== -1) {
      cookBooks.value.splice(index, 1);
      // 如果被删除的项在已选中列表中，也要移除
      const selIndex = selectedCookBooks.value.findIndex((p) => p.id === id);
      if (selIndex !== -1) selectedCookBooks.value.splice(selIndex, 1);
    }
  }

  // 更新菜谱项
  function updateCookBook(id: string, updates: Partial<CookBookItem>) {
    const index = cookBooks.value.findIndex((p) => p.id === id);
    if (index !== -1) {
      const updated = { ...cookBooks.value[index]!, ...updates };
      cookBooks.value[index] = updated;
      // 如果更新的项在已选中列表中，使用新的引用更新它们
      selectedCookBooks.value = selectedCookBooks.value.map((s) =>
        s.id === id ? updated : s,
      );
    }
  }

  // 设置所有菜谱
  function setCookBooks(newCookBooks: CookBookItem[]) {
    cookBooks.value = newCookBooks;
    // 保持已选中的项与新的 cookBooks 同步（保留存在于 newCookBooks 中的项，并替换为 newCookBooks 中的引用）
    const idMap = new Map(newCookBooks.map((i) => [i.id, i] as const));
    selectedCookBooks.value = selectedCookBooks.value
      .map((s) => idMap.get(s.id))
      .filter(Boolean) as CookBookItem[];
  }

  // 设置选中的菜谱（通过 id 添加到选中数组，如果已存在则不重复添加）
  function selectCookBook(id: string) {
    const item = cookBooks.value.find((p) => p.id === id) ?? null;
    if (!item) return null;
    if (!selectedCookBooks.value.some((p) => p.id === id)) {
      selectedCookBooks.value.push(item);
    }
    return item;
  }

  // 通过 id 取消选中（如果存在）
  function deselectCookBook(id: string) {
    const idx = selectedCookBooks.value.findIndex((p) => p.id === id);
    if (idx !== -1) selectedCookBooks.value.splice(idx, 1);
  }

  // 直接设置选中的菜谱数组（传入 CookBookItem[]）
  function setSelectedCookBooks(items: CookBookItem[]) {
    selectedCookBooks.value = items.slice();
  }

  // 清除所有选中
  function clearSelectedCookBooks() {
    selectedCookBooks.value = [];
  }

  return {
    cookBooks,
    selectedCookBooks,
    addCookBook,
    removeCookBook,
    updateCookBook,
    setCookBooks,
    selectCookBook,
    deselectCookBook,
    setSelectedCookBooks,
    clearSelectedCookBooks,
  };
});
