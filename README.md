# Skills UI

Web 界面，用于在本地和远端环境中可视化管理 agent skills。

> **背景**：本项目是 [skills](https://github.com/vercel-labs/skills) CLI 工具的独立 Web UI 前端。开发过程中以 [vercel-labs/skills](https://github.com/vercel-labs/skills) 作为参考基础，UI 本身不依赖其源码，只需要机器上已安装 `skills` CLI（`npm install -g skills` 或 `npx skills`）即可运行。

## 快速启动

```bash
# 安装依赖
bun install

# 启动后端（端口 7420）
bun run dev:server

# 启动前端（端口 5173，代理到后端）
bun run dev:client
```

打开 http://localhost:5173（前端开发服务器，代理到 http://localhost:7420）

## 前置要求

- **Bun** — 运行时和包管理器
- **Skills CLI** — 已安装在机器上（`npm install -g skills` 或使用 `npx skills`）

本 UI 通过子进程调用 `npx skills` 命令来管理 skills，不依赖 skills 源码。

## 功能

- **已安装** — 查看、卸载当前环境的 skills
- **发现市场** — 从 GitHub 搜索并一键安装 skills
- **编辑器** — 直接编辑 SKILL.md 内容
- **更新管理** — 检查并批量更新 skills

## 多平台支持

点击顶栏 **+ 添加平台** 可添加：

| 类型 | 说明 |
|------|------|
| 本地 | 当前机器（Windows/WSL） |
| SSH 远端 | 通过 SSH 管理远端服务器的 skills |

SSH 连接示例（使用 CLAUDE.md 中的服务器）：
- Host: `10.147.19.133`，User: `root`，Password: `TTCN_tg001`

> SSH 模式不在远端安装任何 daemon，仅通过 SSH 执行 `npx skills` 命令。

## 配置文件

平台配置保存在 `~/.skills-ui/config.json`，格式：

```json
{
  "platforms": [
    { "id": "local", "name": "Local WSL", "type": "local" },
    {
      "id": "ssh-moon",
      "name": "华为云 MOON",
      "type": "ssh",
      "host": "10.147.19.133",
      "port": 22,
      "username": "root",
      "password": "TTCN_tg001"
    }
  ]
}
```

## 开发

```bash
bun install

# 启动后端（端口 7420）
bun run dev:server

# 启动前端（端口 5173，代理到后端）
bun run dev:client

# 运行测试
bunx vitest run

# 构建生产版本
bun run build
```

## 架构

```
├── server/           # Hono API 服务器
│   ├── adapters/     # PlatformAdapter 接口 + Local/SSH 实现
│   ├── config/       # 平台配置读写
│   ├── routes/       # API 路由 (platforms, skills, market)
│   ├── services/     # SSH 连接池
│   └── types.ts      # re-export from shared/
├── shared/           # 前后端共享类型定义
└── client/           # React 前端
    └── src/
        ├── components/  # 布局、平台管理组件
        ├── lib/         # API 客户端
        ├── pages/       # 四个主页面
        └── stores/      # Zustand 状态管理
```
