---
title: 用 React 给文件夹做拖拽排序和分页
description: 拖动文件夹时，卡片总会偏出去一截。最后把 Chakra UI 的样式和 dnd-kit 的位移分到两层，才解决了这个问题。
pubDate: 2025-10-07
updatedDate: 2025-10-07
lang: zh-CN
tags:
  - React
  - Chakra UI
  - dnd-kit
  - Vite
  - TypeScript
  - 前端工程
draft: false
heroImage: /images/blog/react-chakra-dnd-pagination-cover.jpg
---

这页把文件和文件夹排在同一个列表里。可以往下翻页，也可以按住一张卡片拖到别处。麻烦的是，松手以后，列表里的顺序、卡片的位置和下一次加载的数据都得对得上。

## 技术栈与背景

- **React 18**：前端核心框架  
- **Chakra UI**：UI 组件库，负责界面快速搭建与主题统一  
- **dnd-kit**：实现文件夹/文件卡片的拖拽排序  
- **Vite**：构建工具，提供快速的本地开发与 mock 支持  
- **TypeScript**：保证类型安全  
- **Rust 风格 Option/Result**：区分空值和请求错误

### 系统目标

- 文件与文件夹的统一展示  
- 拖拽排序与层级管理  
- 分页加载  
- 文件夹/文件的创建、重命名与删除  
- 在 mock 和真实 API 之间切换

## 架构设计

### 1) 状态管理（Zustand + Option）

系统采用了 `zustand` 作为轻量状态管理工具，将 `documents`、`currentFolder`、`isLoading` 统一集中管理，配合 Rust 风格 `Option` 工具类处理「可能为空」的状态。

```ts
// stores/document.ts
import { create } from 'zustand'
import { Option } from '@/shared/utils/rust'
import type { DocumentItem } from '../components/DocumentGridList'

export type DocumentItem = {
  id: string
  type: 'file' | 'folder'
  name: string
  path: string
  parentId?: string
  verified?: boolean
  presentation?: boolean
}

type State = {
  isLoading: boolean
  documents: Option<DocumentItem[]>
  currentFolder: Option<DocumentItem>
  setLoading: (v: boolean) => void
  setDocuments: (v: Option<DocumentItem[]>) => void
  setCurrentFolder: (v: Option<DocumentItem>) => void
}

export const useDocumentStore = create<State>(set => ({
  isLoading: false,
  documents: Option.none(),
  currentFolder: Option.none(),
  setLoading: v => set({ isLoading: v }),
  setDocuments: v => set({ documents: v }),
  setCurrentFolder: v => set({ currentFolder: v })
}))
```

这种结构的好处是直观且可维护：每个状态的变化点都明确，不容易出现状态不同步。

### 2) 拖拽排序（dnd-kit）

通过 `SortableContext` 与 `useSortable` 为每个文件/文件夹组件增加拖拽行为：

```tsx
import { SortableContext } from '@dnd-kit/sortable'

<SortableContext items={documents.map(d => d.id)}>
  {documents.map(doc => (
    <FileCard key={doc.id} id={doc.id} name={doc.name} />
  ))}
</SortableContext>
```

内部用 `arrayMove` 来重排 `documents`，并通过 store 进行全局更新，从而保证 UI 与数据同步。

### 3) 分页加载与 UI 状态分离

分页部分单独抽成 `useDocumentPagination`：

1. 监听当前文件夹 ID 变化  
2. 请求当前页数据（mock or real API）  
3. 合并 / 覆盖数据  
4. 更新 store

UI 完全由 Chakra 组件（`Grid`, `Spinner`, `Button`）来拼装，实现逻辑与表现分离。

## 踩坑记录

### Chakra UI 与 dnd-kit 样式冲突
拖拽时 Chakra 的 `Box` 默认属性和 dnd-kit 的 transform 样式会互相覆盖，导致元素“飘移”。解决方式：在拖拽元素外再包一层容器，样式交给 Chakra，transform 交给 dnd-kit。

### Vite mock 热更新异常
初期使用 `vite-plugin-mock` 时，mock 路径和环境变量没对齐，导致 POST 请求 404。最终通过 `VITE_USE_MOCK` + `vite.config.ts` 的路径重写解决。

## 还没做的部分

- 文件夹树形结构  
- 跨文件夹拖拽移动  
- 服务端分页 + 搜索联动

## 延伸阅读

- dnd-kit 官方文档: https://docs.dndkit.com/  
- Chakra UI: https://chakra-ui.com/  
- Rust Option/Result: https://doc.rust-lang.org/std/option/
