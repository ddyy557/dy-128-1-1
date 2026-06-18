## 1. 架构设计

纯前端单页应用，数据来自本地 JSON 文件，无需后端服务。

```mermaid
graph TD
    A["React 应用层"] --> B["组件层"]
    B --> B1["MomentCard 动态卡片"]
    B --> B2["CommentSection 评论区"]
    B --> B3["MomentList 动态列表"]
    A --> C["状态管理层"]
    C --> C1["Zustand Store"]
    A --> D["数据层"]
    D --> D1["本地 JSON 数据"]
```

## 2. 技术描述

- **前端框架**：React 18 + TypeScript
- **构建工具**：Vite
- **样式方案**：Tailwind CSS 3
- **状态管理**：Zustand
- **图标库**：lucide-react
- **数据来源**：本地 JSON 模拟数据

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 动态列表首页 |

## 4. 数据模型

### 4.1 数据结构定义

```typescript
interface User {
  id: string;
  nickname: string;
  avatar: string;
}

interface Comment {
  id: string;
  userId: string;
  nickname: string;
  avatar: string;
  content: string;
  createdAt: string;
}

interface Moment {
  id: string;
  userId: string;
  nickname: string;
  avatar: string;
  content: string;
  image: string;
  likes: number;
  isLiked: boolean;
  comments: Comment[];
  createdAt: string;
}
```

### 4.2 数据文件

- `src/data/moments.json`：存储所有动态数据
- 包含 5-8 条模拟动态，每条含发布者信息、文字、图片、点赞数、评论

## 5. 组件结构

```
src/
├── components/
│   ├── MomentCard.tsx      # 动态卡片组件
│   ├── CommentSection.tsx  # 评论区组件
│   └── Header.tsx          # 顶部导航
├── data/
│   └── moments.json        # 模拟数据
├── store/
│   └── useMomentStore.ts   # 状态管理
├── types/
│   └── index.ts            # 类型定义
├── utils/
│   └── time.ts             # 时间格式化工具
├── App.tsx
└── main.tsx
```
