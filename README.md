# FluentEng Documentation Theme

FluentEng 是一个基于 VitePress 的文档主题，专注于英语学习内容的展示和组织。

## 特性 | Features

- 🎨 精心设计的主题样式

  - 支持亮色/暗色模式切换
  - 优化的中文/英文排版
  - 响应式设计，支持多种设备
- 📚 专业的文档结构

  - 清晰的导航系统
  - 多级目录支持
  - 搜索功能支持
- 🌐 国际化支持

  - 中英文双语界面
  - 可扩展的多语言支持
  - 针对中文用户优化的字体显示

## 快速开始 | Quick Start

- 安装依赖

```bash
pnpm install
```

- 启动开发服务器

```bash
pnpm docs:dev
```

- 构建文档

```bash
pnpm docs:build
```

- 部署文档

```bash
pnpm docs:deploy
```

## 主题定制 | Theme Customization

主题文件位于 `docs/.vitepress/theme/default_theme/` 目录下，以下是主要文件及其功能说明：

### 基础样式 (base.css)

```css
/**
 * Base Styles
 * Core styling definitions for VitePress documentation theme
 * 
 * 基础样式
 * VitePress文档主题的核心样式定义
 */
```

包含基础样式重置、可访问性优化、响应式设计支持等核心样式定义。

### 自定义块样式 (custom-block.css)

```css
/**
 * Custom Block Styles
 * Styling for special content blocks like info, warning, tip etc.
 * 
 * 自定义块样式
 * 特殊内容块的样式定义，如信息、警告、提示等
 */
```

定义了文档中特殊内容块的样式。

### 代码相关样式

- `vp-code-group.css`: 代码组样式定义
- `vp-code.css`: 代码块主题样式
- 支持语法高亮和代码复制功能

### 字体系统 (fonts.css)

```css
/**
 * Font Definitions
 * Web font loading and font-face declarations
 * 
 * 字体定义
 * Web字体加载和字体声明
 */
```

包含完整的字体定义，支持多语言字符集。

### 图标系统 (icons.css)

```css
/**
 * Icon System Styles
 * SVG icon definitions and common icon styles
 * 
 * 图标系统样式
 * SVG图标定义和通用图标样式
 */
```

提供了丰富的 SVG 图标支持。

## 开发指南 | Development Guide

### 目录结构

```plaintext
docs/
├── .vitepress/
│   ├── theme/
│   │   ├── default_theme/    # 主题样式文件
│   │   └── custom.css        # 自定义样式
│   └── config.ts            # VitePress 配置
├── guide/                   # 指南文档
└── index.md                # 首页
```

### 环境要求

- Node.js >= 18
- pnpm >= 9.15
- macOS/Linux (推荐)

### 主题定制指南

* 变量定制
* 定义主题色变量

```css
:root {
  --vp-c-brand: #646cff;
  --vp-c-brand-light: #747bff;
  --vp-c-brand-lighter: #9499ff;
  --vp-c-brand-dark: #535bf2;
  --vp-c-brand-darker: #454ce1;
}
```

* 布局定制

- 支持响应式布局
- 可自定义导航栏和侧边栏
- 灵活的内容区域配置
- 组件样式定制
  - 支持自定义块样式
  - 可定制代码块主题
  - 支持深色模式适配

## 贡献指南 | Contributing

欢迎提交 Issue 和 Pull Request 来帮助改进这个主题。

1. Fork 这个仓库
2. 创建你的特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交你的改动 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启一个 Pull Request

## 许可证 | License

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 致谢 | Acknowledgments

- [VitePress](https://vitepress.dev/) - 静态站点生成器
- [Vue.js](https://vuejs.org/) - 渐进式 JavaScript 框架
- [Inter](https://rsms.me/inter/) - 现代字体家族
- [Heroicons](https://heroicons.com/) - 简洁的 SVG 图标集

## 技术栈 | Tech Stack

- VitePress
- Vue 3
- TypeScript
- PostCSS
- Inter Font Family

## 浏览器支持 | Browser Support

- Chrome >= 87
- Firefox >= 78
- Safari >= 14
- Edge >= 88

## 更新日志 | Changelog

查看 [CHANGELOG.md](CHANGELOG.md) 了解详细的更新历史。
