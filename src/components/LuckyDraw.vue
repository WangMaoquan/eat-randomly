<script setup lang="ts">
  import { ref, computed, watch, type CSSProperties } from 'vue';
  import type { CookBookItem } from '@/types';
  import { useCookBookStore } from '@/store/useCookBookStore';
  import { isMobile } from '@/utils';

  // 定义组件的属性
  interface Props {
    diameter?: string;
    isAutoStart?: boolean;
  }
  const cookBookStore = useCookBookStore();

  const props = withDefaults(defineProps<Props>(), {
    diameter: '400px',
    isAutoStart: false,
  });

  // 定义组件的事件
  const emit = defineEmits<{
    'prize-selected': [prize: CookBookItem];
  }>();

  // 响应式数据
  const isSpinning = ref(false);
  const spinDegrees = ref(0);
  const prizeCount = computed(() => cookBookStore.selectedCookBooks.length);

  // 计算每个奖品所占的角度
  const anglePerPrize = computed(() =>
    prizeCount.value > 0 ? 360 / prizeCount.value : 0,
  );

  // 计算转盘容器的样式
  const containerStyle = computed<CSSProperties>(() => {
    return {
      width: `${props.diameter}`,
      height: `${props.diameter}`,
    };
  });

  // 当isAutoStart为true时自动开始旋转
  watch(
    () => props.isAutoStart,
    (newVal) => {
      if (newVal && !isSpinning.value && prizeCount.value > 0) {
        startSpin();
      }
    },
  );

  // 生成扇形区域的SVG路径
  function generateSectorPath(index: number): string {
    // 特殊处理：当只有一个奖品时，使用一个完整的圆形路径
    if (prizeCount.value === 1) {
      return 'M50,0 A50,50 0 1,1 50,99.9999 A50,50 0 1,1 50,0 Z';
    }

    const startAngle = index * anglePerPrize.value;
    const endAngle = startAngle + anglePerPrize.value;

    // 转换为弧度
    const startRad = ((startAngle - 90) * Math.PI) / 180;
    const endRad = ((endAngle - 90) * Math.PI) / 180;

    // 计算起点和终点坐标
    const startX = 50 + 50 * Math.cos(startRad);
    const startY = 50 + 50 * Math.sin(startRad);
    const endX = 50 + 50 * Math.cos(endRad);
    const endY = 50 + 50 * Math.sin(endRad);

    // 判断是否是大弧
    const largeArcFlag = anglePerPrize.value > 180 ? 1 : 0;

    return `M50,50 L${startX},${startY} A50,50 0 ${largeArcFlag},1 ${endX},${endY} Z`;
  }

  // 计算文本样式 - 使用相对单位
  function getTextStyle(index: number): CSSProperties {
    const angle = index * anglePerPrize.value + anglePerPrize.value / 2;
    const rad = ((angle - 90) * Math.PI) / 180;
    const radius = 0.7; // 增加半径比例，让文字更靠近边缘

    const scale = isMobile() ? 150 : 200;

    // 使用百分比而不是像素值，确保在不同尺寸下正确定位
    const x = Math.cos(rad) * radius * scale;
    const y = Math.sin(rad) * radius * scale;

    // 文字旋转角度与扇形角度完全一致
    let textRotation = 0;
    if (angle >= 0 && angle < 180) {
      textRotation = angle - 90;
    } else {
      textRotation = angle + 90;
    }

    // 使用相对单位em来设置字体大小，根据屏幕大小自适应
    return {
      position: 'absolute',
      left: '50%',
      top: '50%',
      transform: `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${textRotation}deg)`,
      fontSize: '0.8rem',
      fontWeight: 'bold',
      color: 'white',
      textAlign: 'center',
      width: '12rem', // 使用rem单位
      zIndex: 5,
      textShadow: '1px 1px 2px rgba(0,0,0,0.5)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
    };
  }

  // 开始旋转
  function startSpin() {
    if (isSpinning.value || prizeCount.value === 0) return;

    isSpinning.value = true;

    // 随机选择一个中奖奖品
    const randomPrizeIndex = Math.floor(Math.random() * prizeCount.value);
    const targetPrize = cookBookStore.selectedCookBooks[randomPrizeIndex];

    // 计算旋转角度（至少旋转5圈，然后精确停在目标奖品位置）
    const targetDegrees =
      spinDegrees.value +
      5 * 360 +
      (360 -
        (spinDegrees.value % 360) -
        randomPrizeIndex * anglePerPrize.value -
        anglePerPrize.value / 2);

    // 设置旋转角度
    spinDegrees.value = targetDegrees;

    // 旋转结束后触发事件
    setTimeout(() => {
      isSpinning.value = false;
      emit('prize-selected', targetPrize!);
    }, 4000);
  }
</script>

<template>
  <div class="flex flex-col items-center justify-center">
    <div :style="containerStyle" class="relative m-auto mt-0 mb-0">
      <!-- 转盘 -->
      <div
        class="absolute inset-0 rounded-full overflow-hidden border-4 border-gray-800"
        :style="{
          transform: `rotate(${spinDegrees}deg)`,
          transition: isSpinning ? 'transform 4s ease-out' : 'none',
        }"
      >
        <!-- 使用SVG作为单个背景，一次性绘制所有扇形区域 -->
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 100 100"
          class="absolute inset-0"
        >
          <path
            v-for="(prize, index) in cookBookStore.selectedCookBooks"
            :key="prize.id"
            :d="generateSectorPath(index)"
            :fill="prize.color"
          />
        </svg>

        <!-- 奖品文字 -->
        <div
          v-for="(prize, index) in cookBookStore.selectedCookBooks"
          :key="`text-${prize.id}`"
          :style="getTextStyle(index)"
        >
          {{ prize.name }}
        </div>

        <!-- 转盘中心圆点 -->
        <div
          class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-black rounded-full z-10 flex items-center justify-center"
        >
          <div class="w-10 h-10 bg-gray-800 rounded-full"></div>
        </div>
      </div>

      <!-- 指针 -->
      <div
        class="absolute top-1/2 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center -translate-y-10"
      >
        <!-- 箭头形状，确保居中显示 - 响应式大小 -->
        <div
          class="w-0 h-0 border-l-[0.75rem] border-r-[0.75rem] border-t-0 border-b-[2rem] border-b-red-500 mx-auto border-transparent"
        ></div>
        <!-- 箭头底部的小圆点 -->
        <div class="w-4 h-4 bg-red-600 rounded-full mx-auto"></div>
      </div>
    </div>

    <!-- 旋转按钮 -->
    <button
      class="mt-6 px-10 py-3 bg-linear-to-r from-blue-600 to-indigo-600 text-white rounded-full font-bold text-base shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed z-30 w-full max-w-xs mx-auto"
      @click="startSpin"
      :disabled="isSpinning || prizeCount === 0"
    >
      {{ isSpinning ? '抽奖中...' : '开始抽奖' }}
    </button>

    <!-- 当没有奖品时显示提示 -->
    <div v-if="prizeCount === 0" class="mt-4 text-red-500 text-center px-4">
      暂无抽奖奖品，请先添加奖品
    </div>
  </div>
</template>

<style scoped>
  /* 防止文本选择 */
  * {
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    user-select: none;
  }
</style>
