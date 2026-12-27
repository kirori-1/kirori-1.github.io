---
title: 文档列表的分页状态放在哪儿？
description: 弹窗开没开、当前文件夹里有什么、下一页还有没有数据，我在 Zustand 里分开存。
pubDate: 2025-10-07
updatedDate: 2025-10-07
lang: zh-CN
tags:
  - Zustand
  - React
  - 前端架构
  - 分页
draft: false
---

## 提要

- UI 状态（弹窗、选中、loading）
- 数据状态（当前文件夹、文档列表）
- 分页状态（page、hasMore）

## 好处

- 解耦与可测性
- 更少的无意义重渲染
