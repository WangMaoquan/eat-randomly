import {
  createRouter,
  createWebHistory,
  type RouteRecordRaw,
} from 'vue-router';
import CookBookSelection from '@/views/CookBookSelection.vue';
import CookBookLuckyDrawPage from '@/views/CookBookLuckyDrawPage.vue';

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'cookBookSelection',
    component: CookBookSelection,
    meta: {
      title: '选择菜谱',
    },
  },
  {
    path: '/draw',
    name: 'luckyDraw',
    component: CookBookLuckyDrawPage,
    meta: {
      title: '抽奖',
    },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// 设置页面标题
router.beforeEach((to, _, next) => {
  if (to.meta.title) {
    document.title = to.meta.title as string;
  }
  next();
});

export default router;
