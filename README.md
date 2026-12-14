# CodeSnacks

CodeSnacks 是一个面向 Python 初学者的移动端代码阅读 Flashcard PWA。它不追求替代完整课程，而是帮助用户利用零碎时间逐渐看懂常见 Python 代码。

当前版本包含 120 张卡片，覆盖基础语法、字符串、数据结构、控制流程、函数、错误与文件、模块与对象。应用支持分类、上一张/下一张、左右滑动、加权随机、展开解释、收藏、“看懂了 / 还不熟”状态，以及离线本地搜索。进度只保存在当前设备的 `localStorage`。

## 技术栈

- React + TypeScript + Vite
- `prism-react-renderer` 代码高亮
- `vite-plugin-pwa` Manifest、Service Worker 与离线缓存

## 本地运行

```bash
npm install
npm run dev
```

打开终端显示的本地地址。常用检查：

```bash
npm run typecheck
npm run lint
npm test
npm run build
npm run preview
```

## 新增卡片

卡片按主题放在 [`src/data/cards/`](src/data/cards/) 中。复制同主题文件里的一项，然后修改这些字段即可：

- `id`：不重复的英文标识
- `title`、`category`、`code`
- `oneLineExplanation`：第一屏的大白话解释
- `details`：展开后的逐项说明
- `realWorldUse`：在实际代码里的常见用途
- `keywords`：中英文术语和符号搜索别名

不需要修改 React UI。

## 内容质量检查

`npm test` 会检查 120 张卡片的 ID、必填内容和分类分布，确认示例不含旧的私人项目词汇，并使用 Python 3.9 的语法解析器验证每段示例代码。搜索和随机抽卡的核心行为也有轻量回归测试。

## 本地状态与搜索

收藏、学习状态和上次位置使用 `localStorage` 的 `codesnacks-progress-v1` 保存，并以稳定的卡片 `id` 关联。公开版内容确定后，新增卡片不应修改已有 ID。

搜索在浏览器内直接读取卡片数据和少量检索别名，不连接服务器。中英文、代码内容和 `{`、`[]`、`.` 等符号都可以检索；只查看搜索结果不会自动改变学习状态。

## PWA 与离线

生产构建会生成 Web App Manifest 和 Service Worker，并把核心页面、卡片数据、样式和图标缓存到设备。首次在线打开并加载完成后，核心卡片可以离线使用。

在 iPhone Safari 中打开部署后的 HTTPS 地址，点击分享按钮，选择“添加到主屏幕”，再从主屏幕打开即可使用 standalone 模式。
