# OceanChain - 全栈 Web3 官网项目

本项目是一个基于 Java Spring Boot 后端和 React 前端的全栈 Web3 风格官网。

## 📂 项目结构

- **`HouDuan/`**: 后端代码 (Java, Spring Boot, MyBatis, PostgreSQL/H2)
- **`oceanchain-replica/`**: 前端代码 (React, Vite, Tailwind CSS, Three.js)

---

## 🚀 部署指南 (Deployment Guide)

本项目采用前后端分离部署方案：
- **前端**: Vercel
- **后端**: Zeabur (推荐，操作简单且支持支付宝)
- **数据库**: Supabase (PostgreSQL)

### 1. 数据库部署 (Supabase)

1.  注册并登录 [Supabase](https://supabase.com/)。
2.  创建一个新项目 (Project)，记下 **Database Password**。
3.  **关键：由于生产环境通常仅支持 IPv4，请开启 Pooler 模式**：
    - 进入 `Settings` -> `Database` -> `Connection Pooler`。
    - 模式选择 `Transaction`，记下生成的 **Host** 和端口 **6543**。
    - 记下 **User** (通常格式为 `postgres.xxxx`)。
4.  进入 **SQL Editor**，运行 `HouDuan/sql/schema_pg.sql` 完成表结构和初始数据初始化。

### 2. 后端部署 (Zeabur - 推荐方案)

Zeabur 原生支持 Spring Boot，且支持支付宝支付，是目前最稳定的部署选择。

1.  登录 [Zeabur](https://zeabur.com/)，关联 GitHub 仓库。
2.  **创建服务**: 选择仓库后，在配置界面务必将 **Root Directory** 设置为 `HouDuan`。
3.  **配置环境变量 (Variables)**:
    - `DB_DRIVER`: `org.postgresql.Driver`
    - `MYSQL_URL`: `jdbc:postgresql://<Supabase_Pooler_Host>:6543/postgres?sslmode=require`
    - `MYSQL_USER`: `<Supabase_Pooler_User>` (注意是那个长串用户名)
    - `MYSQL_PASSWORD`: `<你的数据库密码>`
    - `SQL_INIT_MODE`: `never`
    - `SERVER_PORT`: `8080`
    - `JAVA_OPTS`: `-Djava.net.preferIPv4Stack=true` (强制使用 IPv4 以确保连接通畅)
4.  **公开访问**: 在 `Networking` 标签下点击 `Generate Domain` 生成后端 API 域名。

### 3. 前端部署 (Vercel)

1.  在 Vercel 导入仓库，**Root Directory** 选择 `oceanchain-replica`。
2.  **环境变量**:
    - `VITE_API_URL`: 填入 Zeabur 生成的外网域名（例如 `https://xxx.zeabur.app`，末尾不要带 `/`）。
3.  点击 **Deploy**。

---

## ✨ 项目亮点
- **自动化运维**: 关联 GitHub，代码推送即自动构建部署。
- **全响应式设计**: 完美适配手机、平板及 PC 端，修复了首页文字溢出等 UI 问题。
- **动态数据驱动**: 新闻动态、团队成员、招聘岗位均从云数据库实时获取。
- **专业排版**: 详情页采用宋体字族，配合首行缩进与 3D 粒子背景，提升 Web3 科技感。

---

## 📝 常见问题 (FAQ)
- **数据库连接失败 (Network unreachable)**: 请检查是否使用了 Supabase 的 Pooler 地址（端口 6543）而非直接连接地址。
- **后端驱动错误**: 确保 `HouDuan/pom.xml` 中已包含 `postgresql` 依赖驱动。
- **前端显示空数据**: 检查 Vercel 的环境变量 `VITE_API_URL` 是否已正确指向后端域名。
