# 🎯 一切皆转盘

一个通用的随机选择转盘工具，可用于午餐选择、任务分配、活动安排等任何场景。

## 功能特性

- **大转盘抽奖**：流畅的旋转动画，随机抽取结果
- **自定义选项**：自由添加/删除转盘选项
- **多配置管理**：支持保存多个配置方案，一键切换
- **导入/导出**：配置可导出为 JSON 文件，也可从文件导入
- **数据持久化**：所有配置自动保存到浏览器 localStorage
- **响应式布局**：适配桌面、平板、手机等多种屏幕尺寸

## 技术栈

- 原生 HTML / CSS / JavaScript（无框架依赖）
- Canvas 绘制转盘
- localStorage 本地存储
- Vercel 静态托管

## 项目结构

```
lunch-wheel/
├── public/
│   ├── index.html          # 页面结构
│   ├── css/
│   │   └── style.css       # 样式（含响应式）
│   ├── js/
│   │   ├── wheel.js        # 转盘绘制与旋转逻辑
│   │   ├── config.js       # 配置管理（存储/导入/导出）
│   │   ├── ui.js           # UI 渲染函数
│   │   └── app.js          # 主应用逻辑与事件绑定
│   └── Launch.json         # 默认加载配置
├── package.json
├── vercel.json
└── .gitignore
```

## 本地运行

```bash
cd lunch-wheel
npm run dev
```

或使用任意静态服务器：

```bash
npx serve public
```

## 部署到 Vercel

### 方式一：Vercel CLI

```bash
npm install -g vercel
vercel login
vercel
```

### 方式二：GitHub 集成

1. 将项目推送到 GitHub
2. 登录 [vercel.com](https://vercel.com)
3. Import 该仓库
4. 点击 Deploy

项目配置为纯静态托管，无需构建步骤。

## 使用说明

1. **添加选项**：在右侧面板输入名称，点击"添加"
2. **开始抽奖**：点击"开始抽奖"按钮
3. **保存配置**：点击 💾 按钮，输入配置名称
4. **切换配置**：从下拉菜单选择已保存的配置
5. **删除配置**：选择配置后点击 🗑️ 按钮
6. **导出配置**：点击底部"导出"下载 JSON 文件
7. **导入配置**：点击底部"导入"选择 JSON 文件

## 默认配置

首次访问时自动加载 `public/Launch.json` 作为默认配置。可修改此文件来自定义初始选项。

## 浏览器支持

- Chrome / Edge（推荐）
- Firefox
- Safari
- 移动端浏览器
