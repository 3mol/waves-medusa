# waves-medusa

基于官方 [`medusajs/dtc-starter`](https://github.com/medusajs/dtc-starter)（Medusa v2）定制的独立商城仓库，用于与 **Waves ERP**（`waves-projects`）联调对接。每次推送到 `main` 分支或发布 `v*` tag 时，GitHub Actions 会自动构建并推送预构建镜像至 GHCR：

- **镜像地址**：`ghcr.io/3mol/waves-medusa:latest`（同时推送 `sha-<7位>` 或对应 `v*` tag）

## 相对官方 `dtc-starter` 的定制改动

1. **`apps/backend/medusa-config.ts`**：开发模式关闭本地 PostgreSQL SSL、显式配置 `redisUrl` 与 Vite HMR（`0.0.0.0:5173`）。
2. **`apps/backend/src/api/middlewares.ts`**：在 `/store/orders` 上使用 `allowFields('fulfillments.labels')` 放行运单号字段。
3. **`apps/storefront/src/lib/config.ts` & `src/middleware.ts`**：拆分服务端内网地址（`MEDUSA_BACKEND_URL`）与浏览器访问地址（`NEXT_PUBLIC_MEDUSA_BACKEND_URL`），解决 Docker 环境下客户端 `Failed to fetch`。
4. **`apps/storefront/src/lib/data/orders.ts`**：订单查询由 `cache: "force-cache"` 切换为 `cache: "no-store"`，确保后台/ERP 更新状态后前台刷新即时生效，并拉取 `*fulfillments,*fulfillments.labels`。
5. **`apps/storefront/src/modules/order/components/shipping-details/index.tsx`**：订单详情 Delivery 区域新增 `Tracking` 运单号展示。
6. **`docker/start.sh` & `docker/start-storefront.sh`**：容器启动自动执行数据库迁移（含初始种子数据）、幂等创建默认管理员账号，并自动导出 Publishable API Key 共享给 Storefront。

## 使用方式

在 Waves 仓库中直接运行（无需 clone 本仓库或本地构建）：

```bash
docker compose -f deploy/medusa/docker-compose.yml up -d
```

- Storefront 前台：http://localhost:8000
- Medusa Admin 后台：http://localhost:9000/app（默认账号 `admin@medusa.local` / `supersecret`）
- 后端健康检查：http://localhost:9000/health
