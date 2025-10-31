import type { DocItem } from '@/types';
import { cookData } from './dish-data';

const transformDishTypeMap: Record<string, string> = {
  vegetable_dish: '蔬菜',
  meat_dish: '荤菜',
  drink: '饮料菜品',
  aquatic: '水产',
  breakfast: '早餐',
  staple: '主食',
  'semi-finished': '半成品加工',
  soup: '汤与粥',
  dessert: '甜点',
  condiment: '酱料和其它材料',
};

type DishMapItem = { cookName: string; howDo: string };

const dishMap = new Map<string, DishMapItem[]>();
const dishesTypes: string[] = [];

// 使用一次遍历完成分组，避免重复 split 与多层 try/catch
const data = (cookData ?? []) as DocItem[];

// 中间结构：typeKey -> (cookName -> texts[])
const grouped = new Map<string, Map<string, string[]>>();

for (const dish of data) {
  if (!dish || !dish.location) continue;

  const parts = dish.location.split('/');
  const typeKey = parts[0];
  if (!typeKey) continue;

  // 剩余部分作为菜名及其路径，原先逻辑将 location 重写为 slice(1).join('/'),
  // 此处取其第一个片段作为菜名（如果存在）
  const remainder = parts.length > 1 ? parts.slice(1).join('/') : '';
  const nameSegment = remainder ? remainder.split('/')[0] : '';

  let dishNameRaw = nameSegment || remainder || '未知菜品';
  let dishName: string;
  try {
    dishName = decodeURIComponent(dishNameRaw);
  } catch (e) {
    // 解码失败时回退到原始字符串并记录警告
    dishName = dishNameRaw;
    // 使用 console.warn 以便调试，但不阻断流程
    // eslint-disable-next-line no-console
    console.warn(`decodeURIComponent failed for "${dishNameRaw}":`, e);
  }

  let typeMap = grouped.get(typeKey);
  if (!typeMap) {
    typeMap = new Map<string, string[]>();
    grouped.set(typeKey, typeMap);
  }

  const texts = typeMap.get(dishName) || [];
  if (dish.text) texts.push(dish.text);
  typeMap.set(dishName, texts);
}

// 将中间结构转为最终导出结构
for (const [typeKey, typeMap] of grouped) {
  const typeName = transformDishTypeMap[typeKey];
  if (!typeName) continue;

  const dishMapItems: DishMapItem[] = [];
  for (const [cookName, texts] of typeMap) {
    dishMapItems.push({ cookName, howDo: texts.join('') });
  }

  dishesTypes.push(typeName);
  dishMap.set(typeName, dishMapItems);
}

export { dishMap, dishesTypes };
