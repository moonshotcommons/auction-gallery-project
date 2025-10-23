# CORS 问题解决方案

## 问题描述

在开发过程中遇到了 CORS (Cross-Origin Resource Sharing) 错误：

```
Access to fetch at 'https://api.goldsky.com/...' from origin 'http://localhost:5173' 
has been blocked by CORS policy: Response to preflight request doesn't pass access control check: 
Redirect is not allowed for a preflight request.
```

## 问题原因

1. **浏览器安全策略**：浏览器的同源策略阻止了跨域请求
2. **GraphQL 预检请求**：POST 请求触发了 CORS 预检，但目标服务器可能不支持或重定向了预检请求
3. **端点变更**：The Graph 的 Hosted Service 已经停止服务，需要使用新的端点

## 解决方案

### 方案 1: 使用 Vite 代理 (推荐)

在 `vite.config.ts` 中配置代理：

```typescript
export default defineConfig({
  server: {
    proxy: {
      '/api/subgraph': {
        target: 'https://api.goldsky.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/subgraph/, ''),
      }
    }
  }
})
```

### 方案 2: CORS 代理服务

使用公共 CORS 代理服务：

```typescript
// 在 constants.ts 中
subgraphUrl: 'https://cors-anywhere.herokuapp.com/https://api.goldsky.com/...'
```

**注意**：公共代理服务可能不稳定，仅适用于开发环境。

### 方案 3: 后备数据机制 (当前采用)

应用已经实现了优雅的错误处理和数据回退：

```typescript
// 在 useAuctionData.ts 中
useEffect(() => {
  if (error && !auction) {
    console.warn('GraphQL查询失败，使用模拟数据:', error.message);
    const currentNounId = 1000 + Math.floor(Date.now() / 86400000);
    setFallbackData(generateMockAuction(currentNounId, true));
  }
}, [error, auction]);
```

### 方案 4: 使用不同的 Subgraph 提供商

尝试不同的 GraphQL 端点：

1. **Goldsky**: `https://api.goldsky.com/api/public/...`
2. **The Graph Studio**: `https://api.studio.thegraph.com/query/...`
3. **Alchemy Subgraphs**: `https://subgraph.satsuma-prod.com/...`

## 当前状态

项目当前使用 **方案 3**，确保无论网络状况如何，用户都能看到完整的界面和功能演示。

- ✅ **真实数据**：当网络连接正常时显示实时拍卖数据
- ✅ **模拟数据**：当网络失败时使用高质量的模拟数据
- ✅ **状态指示**：清楚标识当前数据来源（真实/模拟）
- ✅ **用户体验**：无论哪种情况都能正常使用应用

## 生产环境建议

1. **后端代理**：在生产环境中，建议通过后端服务代理 GraphQL 请求
2. **私有端点**：使用 The Graph Studio 创建私有 subgraph 部署
3. **缓存策略**：实现适当的数据缓存减少 API 调用
4. **监控告警**：监控 API 可用性和响应时间

## 验证测试

使用 curl 测试端点可用性：

```bash
curl -X POST \
  -H "Content-Type: application/json" \
  -d '{"query":"query { auctions(first: 1) { id } }"}' \
  'https://api.goldsky.com/api/public/project_cldf2o9pqagp43svvbk5u3kmo/subgraphs/nouns/prod/gn'
```

这应该返回正常的 JSON 响应，确认端点可用。