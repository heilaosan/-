# 无限画布 AI 创作工具

一个基于 React + TypeScript 开发的无限画布应用，支持使用豆包 Seedream AI 生成图片。

## 功能特性

- 🎨 **无限画布** - 支持缩放、平移的无限工作区
- 🤖 **AI 生图** - 集成豆包 Seedream-4.0 模型
- 🖼️ **图片管理** - 拖拽、缩放、删除生成的图片
- 🌙 **暗黑主题** - 高级暗黑风格界面
- 💾 **本地存储** - API Key 仅保存在本地浏览器

## 使用方式

### 方式一：直接打开（推荐开发测试）

1. 确保已安装 [Node.js](https://nodejs.org/) (v18+)
2. 在项目目录打开命令行
3. 运行以下命令：

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

4. 浏览器自动打开 http://localhost:5173
5. 点击左侧工具栏的「设置」按钮，输入 ARK API Key
6. 在底部输入描述，点击生成

### 方式二：构建生产版本

```bash
# 构建生产版本
npm run build

# 预览构建结果
npm run preview
```

构建后的文件在 `dist` 目录，可以直接部署到静态服务器。

**注意**：生产版本直接调用豆包 API，可能会遇到浏览器 CORS 限制。解决方案：

1. **使用浏览器扩展**（最简单）
   - Chrome 安装 [Allow CORS](https://chrome.google.com/webstore/detail/allow-cors-access-control/lhobafahddgcelffkeicbaginigeejlf) 扩展
   - 开启 "Allow CORS" 开关
   - 刷新页面即可使用

2. **配置代理服务器**（推荐正式部署）
   - 使用 Nginx 反向代理
   - 或使用 Node.js 搭建简单代理服务

## 获取 API Key

1. 访问 [火山引擎控制台](https://console.volcengine.com/)
2. 注册/登录账号
3. 进入「火山方舟」→「API Key 管理」
4. 创建新的 API Key
5. 确保已开通「Seedream」模型权限

## 快捷键

| 快捷键 | 功能 |
|--------|------|
| 滚轮 | 平移画布 |
| Ctrl + 滚轮 | 缩放画布 |
| Ctrl + 拖拽 | 平移画布 |
| Enter | 发送生成请求 |
| Escape | 关闭弹窗 |

## 项目结构

```
infinite-canvas/
├── src/
│   ├── components/     # UI 组件
│   ├── hooks/         # 状态管理
│   ├── services/      # API 服务
│   └── utils/         # 工具函数
├── public/            # 静态资源
├── dist/              # 构建输出
└── package.json       # 项目配置
```

## 技术栈

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Zustand（状态管理）
- Framer Motion（动画）
- Axios（HTTP 请求）

## 注意事项

1. **API Key 安全**：Key 仅存储在浏览器本地，不会上传到任何服务器
2. **CORS 限制**：生产环境需要处理跨域问题
3. **网络要求**：需要能够访问火山引擎 API（国内网络通常没问题）

## 常见问题

**Q: 提示 "API Key 无效"**
A: 请检查 Key 是否完整复制，或尝试重新生成 Key

**Q: 提示 "跨域错误"**
A: 安装浏览器 CORS 扩展，或配置代理服务器

**Q: 生成图片失败**
A: 检查网络连接，确认已开通 Seedream 模型权限

## 开发计划

- [ ] 视频生成功能
- [ ] 图片编辑功能（裁剪、旋转）
- [ ] 画布导出为图片
- [ ] 多语言支持
- [ ] 历史记录

## License

MIT
