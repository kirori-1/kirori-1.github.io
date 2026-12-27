---
title: WordPress 安全加固清单
description: 限制登录请求，关闭后台文件编辑，定期试一次备份恢复。
pubDate: 2025-10-07
updatedDate: 2025-10-07
lang: zh-CN
tags:
  - WordPress
  - 安全
  - Nginx
  - Fail2ban
  - WAF
  - Cloudflare
draft: false
---

- 禁用后台在线编辑：`define('DISALLOW_FILE_EDIT', true);`
- 限制登录速率（Nginx `limit_req`）
- 关闭或限制 XML-RPC
- Fail2ban + Nginx 日志
- WAF/CDN、HTTPS、HSTS
- 定期备份与恢复演练
