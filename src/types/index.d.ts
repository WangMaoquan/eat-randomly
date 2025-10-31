/**
 * 菜谱项（CookBook）接口定义
 */
export interface CookBookItem {
  id: string;
  name: string;
  color: string;
}

/**
 * 部分菜谱项接口（用于添加时，不包含 id）
 */
export interface PartialCookBookItem extends Omit<CookBookItem, 'id'> {
  name: string;
  color: string;
}

/**
 * 文档项接口定义
 */
export interface DocItem {
  location: string;
  title: string;
  text: string;
}

/**
 * 烹饪数据接口定义
 */
export interface CookData {
  docs: DocItem[];
}
