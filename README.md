# GameNest — 联机小游戏中心

一个支持多人实时在线对战的小游戏平台，支持创建房间、实时聊天、准备系统，第一个游戏为经典井字棋。

## 功能

- **大厅系统** — 游戏卡片展示，在线人数统计，房间列表浏览
- **房间系统** — 创建/加入房间，房主管理，最多 2 人对战 + 观战
- **实时聊天** — 房间内聊天，系统消息提示（加入/离开/断线/游戏结果）
- **准备系统** — 双方准备后 3 秒倒计时开始游戏
- **井字棋对战** — 实时对弈，胜负判定，断线重连，再来一局
- **中英双语** — 支持中/英文切换，默认中文，偏好自动保存
- **Toast 提示** — 错误/成功/信息提示，替代浏览器弹窗

## 技术栈

| 模块 | 技术 |
|------|------|
| 前端 | React 19 + Vite 6 + TypeScript + Zustand |
| 后端 | Node.js + Express + Socket.IO 4 + TypeScript |
| 共享 | 共享类型与事件定义包（npm workspaces） |
| 构建 | npm workspaces monorepo + concurrently |

## 项目结构

```
GameNest/
├── shared/          # 共享类型、事件常量、配置
│   └── src/
│       ├── types.ts       # Player, Room, ChatMessage 等接口
│       ├── events.ts      # Socket.IO 事件名常量
│       └── constants.ts   # 配置常量（超时、长度限制等）
├── server/          # 后端服务
│   └── src/
│       ├── socket.ts              # Socket.IO 服务入口
│       ├── managers/              # PlayerManager, RoomManager, GameManager
│       ├── games/TicTacToe.ts     # 井字棋逻辑
│       └── handlers/              # lobby, room, game 事件处理
├── client/          # 前端应用
│   └── src/
│       ├── i18n/                  # 中英文翻译
│       ├── stores/                # Zustand 状态管理
│       ├── components/
│       │   ├── layout/            # Header, Layout
│       │   ├── lobby/             # 昵称输入, 游戏卡片, 房间列表
│       │   ├── room/              # 玩家列表, 聊天, 准备按钮
│       │   └── game/              # 游戏区域, 井字棋组件
│       └── styles/                # CSS Modules + 全局主题
└── package.json     # 根配置，workspaces 定义
```

## 快速开始

### 环境要求

- Node.js >= 18
- npm >= 9

### 安装

```bash
git clone git@github.com:SSStttudy/gamenest.git
cd gamenest
npm install
```

### 开发

```bash
npm run dev
```

启动后：
- 前端：http://localhost:5173
- 后端：http://localhost:3001
- 健康检查：http://localhost:3001/api/health

### 构建

```bash
npm run build
```

## 游戏流程

1. 输入昵称进入大厅
2. 浏览游戏卡片，点击「开始」创建房间
3. 等待其他玩家加入（或在房间列表中加入已有房间）
4. 双方点击「准备」→ 3 秒倒计时 → 游戏开始
5. 井字棋对弈，先三子连线者获胜
6. 游戏结束后点击「再来一局」，双方同意后交换先手重新开始

## 玩法说明

- X 先手，O 后手
- 每次获胜后交换执子顺序
- 断线后有 60 秒重连窗口，超时判负
- 观战者可加入房间观看对局但无法落子
