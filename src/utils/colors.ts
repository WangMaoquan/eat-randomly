/**
 * 不重复随机颜色生成工具
 */

/**
 * 生成不重复的随机颜色
 * @param usedColors 已使用的颜色数组，用于避免重复
 * @param options 配置选项
 * @returns 生成的随机颜色
 */
export function generateUniqueRandomColor(
  usedColors: string[] = [],
  options: {
    saturation?: number; // 饱和度范围 0-100
    lightness?: number; // 亮度范围 0-100
    count?: number; // 可选，一次性生成多个颜色
  } = {},
): string | string[] {
  const { saturation = 70, lightness = 50, count = 1 } = options;

  // 预定义的一组美观颜色，当需要大量颜色时使用
  const predefinedColors = [
    '#FF6B6B',
    '#4ECDC4',
    '#45B7D1',
    '#96CEB4',
    '#FFEAA7',
    '#DDA0DD',
    '#98D8C8',
    '#F7DC6F',
    '#BB8FCE',
    '#85C1E9',
    '#F8C471',
    '#82E0AA',
    '#F1948A',
    '#AED6F1',
    '#D7BDE2',
    '#F9E79F',
    '#86C166',
    '#F5B7B1',
    '#A3E4D7',
    '#D2B4DE',
  ];

  // 生成单个随机颜色的函数
  const generateRandomColor = (): string => {
    // 尝试从预定义颜色中选择未使用的颜色
    const availablePredefined = predefinedColors.filter(
      (color) => !usedColors.includes(color),
    );
    if (availablePredefined.length > 0) {
      return availablePredefined[
        Math.floor(Math.random() * availablePredefined.length)
      ]!;
    }

    // 如果预定义颜色用完了，生成随机的 HSL 颜色
    let newColor: string;
    do {
      // 使用 HSL 确保颜色鲜艳且可区分
      const hue = Math.floor(Math.random() * 360);
      newColor = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
    } while (usedColors.includes(newColor));

    return newColor;
  };

  // 根据 count 参数决定返回单个颜色还是颜色数组
  if (count === 1) {
    return generateRandomColor();
  }

  const colors: string[] = [];
  for (let i = 0; i < count; i++) {
    const color = generateRandomColor();
    colors.push(color);
    usedColors.push(color); // 将新生成的颜色添加到已使用列表，避免本次调用中的重复
  }

  return colors;
}

/**
 * 颜色管理类，用于管理一组不重复的颜色
 */
export class ColorManager {
  private usedColors: Set<string> = new Set();

  /**
   * 获取一个不重复的随机颜色
   */
  getUniqueColor(options?: {
    saturation?: number;
    lightness?: number;
  }): string {
    const color = generateUniqueRandomColor([...this.usedColors], options);
    if (typeof color === 'string') {
      this.usedColors.add(color);
      return color;
    }
    // 这种情况理论上不会发生，因为count默认是1
    throw new Error('Unexpected color return type');
  }

  /**
   * 批量获取多个不重复的随机颜色
   */
  getUniqueColors(
    count: number,
    options?: {
      saturation?: number;
      lightness?: number;
    },
  ): string[] {
    const colors = generateUniqueRandomColor([...this.usedColors], {
      ...options,
      count,
    });

    if (Array.isArray(colors)) {
      colors.forEach((color) => this.usedColors.add(color));
      return colors;
    }

    // 这种情况理论上不会发生，因为count参数已经指定
    throw new Error('Unexpected color return type');
  }

  /**
   * 重置已使用的颜色记录
   */
  reset(): void {
    this.usedColors.clear();
  }

  /**
   * 添加颜色到已使用列表（如果需要避免特定颜色被使用）
   */
  addUsedColor(color: string): void {
    this.usedColors.add(color);
  }

  /**
   * 移除已使用的颜色（允许再次使用）
   */
  removeUsedColor(color: string): void {
    this.usedColors.delete(color);
  }

  /**
   * 获取当前已使用的颜色列表
   */
  getUsedColors(): string[] {
    return [...this.usedColors];
  }
}

// 默认导出颜色管理器实例，方便直接使用
export default new ColorManager();
