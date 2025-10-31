# 随机菜谱抽取应用

一个基于 Vue 3 + TypeScript + Vite 构建的随机菜谱抽取应用，帮助你在面对众多菜谱选择困难时做出决定。

## 功能特性

- 📋 菜谱分类浏览与选择
- 🎯 多选菜谱后进行随机抽取
- 🎡 视觉化的抽奖转盘效果
- 📱 响应式设计，支持移动端和桌面端
- 🎨 现代化 UI 设计，流畅的交互动画
- 🚀 基于 Pinia 的状态管理

## 技术栈

- **前端框架**: Vue 3 + Composition API
- **类型系统**: TypeScript
- **构建工具**: Vite
- **路由管理**: Vue Router 4
- **状态管理**: Pinia
- **样式框架**: Tailwind CSS 4
- **UUID 生成**: uuid

## 安装与运行

### 前置要求

- Node.js >= 18.x
- pnpm 包管理器（推荐）

### 安装步骤

```bash
# 克隆仓库（如果适用）
git clone [仓库地址]
cd eat-randomly

# 安装依赖
pnpm install

# 开发模式运行
pnpm run dev

# 构建生产版本
pnpm run build

# 预览生产版本
pnpm run preview
```

## 项目结构

```
eat-randomly/
├── src/
│   ├── assets/        # 静态资源文件
│   ├── components/    # 可复用组件
│   │   ├── CategoryList.vue  # 分类列表组件
│   │   ├── LuckyDraw.vue     # 抽奖转盘组件
│   │   ├── RecipeGrid.vue    # 菜谱网格组件
│   │   └── SearchModal.vue   # 搜索模态框组件
│   ├── router/        # 路由配置
│   ├── store/         # Pinia 状态管理
│   ├── types/         # TypeScript 类型定义
│   ├── utils/         # 工具函数
│   ├── views/         # 页面组件
│   │   ├── CookBookSelection.vue    # 菜谱选择页面
│   │   └── CookBookLuckyDrawPage.vue # 抽奖页面
│   ├── App.vue        # 应用根组件
│   ├── main.ts        # 应用入口文件
│   └── style.css      # 全局样式
├── public/            # 公共静态资源
├── index.html         # HTML 入口文件
└── package.json       # 项目配置和依赖
```

## 页面说明

### 1. 菜谱选择页面 (CookBookSelection)

- 左侧分类导航，可按类别筛选菜谱
- 右侧菜谱网格展示，支持多选
- 底部操作按钮：清空选中、去抽取菜谱
- 移动端优化：侧边抽屉式分类选择

### 2. 抽奖页面 (CookBookLuckyDrawPage)

- 顶部返回按钮，可返回修改菜谱选择
- 中央抽奖转盘，展示所有已选择的菜谱
- 抽奖按钮，点击开始随机抽取
- 结果展示模态框

## 响应式设计

- **桌面端**: 完整展示分类导航和菜谱网格
- **移动端**: 汉堡菜单打开侧边分类，优化布局适应小屏幕
- 顶部标题在移动端隐藏，节省屏幕空间
- 抽奖转盘大小自适应不同屏幕尺寸

## 开发指南

### 组件开发

1. 在 `src/components/` 下创建新组件
2. 使用 Vue 3 Composition API 和 TypeScript
3. 遵循 Tailwind CSS 样式规范

### 添加新功能

1. 在 `src/views/` 下创建新页面
2. 在 `src/router/index.ts` 中注册路由
3. 在 `src/store/` 中管理相关状态（如需要）

## 许可证

MIT License

## 数据来源

感谢 [程序员做饭指南](https://cook.aiursoft.com/) 提供的菜谱数据
