# 部署指南

## GitHub Pages 部署

### 1. 建立 GitHub 儲存庫

1. 在 GitHub 上建立新的儲存庫，名稱為 `ssrf-management-tool`
2. 將本地專案推送到 GitHub：

```bash
git init
git add .
git commit -m "feat: 初始化 SSRF 管理工具專案"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/ssrf-management-tool.git
git push -u origin main
```

### 2. 啟用 GitHub Pages

1. 進入儲存庫的 Settings 頁面
2. 滾動到 "Pages" 區段
3. 在 "Source" 選擇 "GitHub Actions"
4. 儲存設定

### 3. 自動部署

當您推送程式碼到 `main` 分支時，GitHub Actions 會自動：
1. 安裝依賴套件
2. 建置專案
3. 部署到 GitHub Pages

### 4. 存取應用程式

部署完成後，您可以在以下網址存取應用程式：
`https://YOUR_USERNAME.github.io/ssrf-management-tool/`

## 本地開發

### 啟動開發伺服器

```bash
npm run dev
```

### 建置生產版本

```bash
npm run build
```

### 預覽生產版本

```bash
npm run preview
```

## 專案結構

```
ssrf-management-tool/
├── public/                 # 靜態資源
├── src/
│   ├── components/         # React 元件
│   ├── pages/             # 頁面元件
│   ├── store/             # 狀態管理
│   ├── types/             # TypeScript 型別
│   ├── utils/             # 工具函數
│   └── data/              # 靜態資料
├── .github/workflows/     # GitHub Actions
└── dist/                  # 建置輸出
```

## 注意事項

- 確保 `vite.config.ts` 中的 `base` 設定正確
- GitHub Pages 部署需要一些時間，請耐心等待
- 如果部署失敗，請檢查 GitHub Actions 的日誌
