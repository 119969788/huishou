# Polymarket Polygon 一键全仓赎回（最终稳定版）

## 特性
- 浏览器钱包连接
- 自动扫描已 Resolve 仓位
- 一键批量赎回
- 内置 Vercel Serverless API 中转
- 不怕子图下线 / 不怕 CORS

## 一键部署

1. 上传本项目到 GitHub
2. 打开：https://vercel.com/new
3. Import 仓库 → Framework 选 Vite
4. Build: npm run build
5. Output: dist
6. Deploy

## 本地运行
```bash
npm install
npm run dev
```

## 安全
- 不接触私钥
- 所有交易通过钱包签名
- 建议小钱包测试
