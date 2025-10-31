/**
 * 获取当前屏幕宽度
 * @returns 当前屏幕的宽度（像素）
 */
export function getScreenWidth(): number {
  return window.innerWidth;
}

/**
 * 判断是否为移动设备屏幕
 * @param breakpoint 移动设备的断点宽度，默认768px
 * @returns 如果是移动设备返回true，否则返回false
 */
export function isMobile(breakpoint: number = 768): boolean {
  return getScreenWidth() < breakpoint;
}

/**
 * 判断是否为平板设备屏幕
 * @param minBreakpoint 平板设备的最小断点宽度，默认768px
 * @param maxBreakpoint 平板设备的最大断点宽度，默认1024px
 * @returns 如果是平板设备返回true，否则返回false
 */
export function isTablet(
  minBreakpoint: number = 768,
  maxBreakpoint: number = 1024,
): boolean {
  const width = getScreenWidth();
  return width >= minBreakpoint && width < maxBreakpoint;
}

/**
 * 判断是否为桌面设备屏幕
 * @param breakpoint 桌面设备的断点宽度，默认1024px
 * @returns 如果是桌面设备返回true，否则返回false
 */
export function isDesktop(breakpoint: number = 1024): boolean {
  return getScreenWidth() >= breakpoint;
}

/**
 * 添加屏幕尺寸变化监听器
 * @param callback 屏幕尺寸变化时的回调函数
 * @returns 取消监听器的函数
 */
export function onScreenSizeChange(callback: () => void): () => void {
  window.addEventListener('resize', callback);

  // 返回取消监听器的函数
  return () => {
    window.removeEventListener('resize', callback);
  };
}

/**
 * 获取当前设备类型
 * @returns 返回 'mobile', 'tablet', 或 'desktop'
 */
export function getDeviceType(): 'mobile' | 'tablet' | 'desktop' {
  const width = getScreenWidth();
  if (width < 768) return 'mobile';
  if (width < 1024) return 'tablet';
  return 'desktop';
}

/**
 * 获取响应式值
 * @param mobileValue 移动设备的值
 * @param tabletValue 平板设备的值
 * @param desktopValue 桌面设备的值
 * @returns 根据当前设备类型返回对应的值
 */
export function getResponsiveValue<T>(
  mobileValue: T,
  tabletValue: T,
  desktopValue: T,
): T {
  const deviceType = getDeviceType();
  switch (deviceType) {
    case 'mobile':
      return mobileValue;
    case 'tablet':
      return tabletValue;
    case 'desktop':
      return desktopValue;
    default:
      return mobileValue;
  }
}
