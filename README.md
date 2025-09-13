# SSRF 管理工具

一個專為滲透測試工程師設計的現代化 SSRF (Server-Side Request Forgery) 管理工具，提供直觀的介面來管理 payloads、URLs 和測試案例。

![首頁截圖](images/home.png)
![Payloads 頁面截圖](images/payloads.png)

## 功能特色

### 🔧 核心功能
- **Payload 管理**: 建立、編輯、分類和搜尋各種 SSRF payloads
- **URL 管理**: 管理 Source URLs 和 Target URLs
- **測試案例**: 建立和管理系統化測試案例
- **資料視覺化**: 提供直觀的統計資訊和資料展示
- **報告匯出**: 支援測試報告的匯出功能

### 🎨 使用者體驗
- **響應式設計**: 支援桌面和行動裝置
- **深色/淺色主題**: 可切換的主題模式
- **鍵盤快捷鍵**: 提高操作效率
- **即時搜尋**: 快速找到所需的 payloads
- **一鍵複製**: 快速複製 payload 到剪貼簿

### 🛡️ 安全考量
- **合法使用提醒**: 明確標示僅供合法資安測試使用
- **授權確認**: 提醒使用者確保擁有適當授權
- **資料驗證**: 內建 payload 格式驗證

## 支援的協定

### File Protocol
- 檔案系統存取 (`file:///etc/passwd`)
- Windows 系統檔案 (`file:///C:/Windows/System32/drivers/etc/hosts`)
- 系統資訊讀取 (`file:///proc/version`)

### HTTP Protocol
- 本地端口掃描 (`http://127.0.0.1:22`)
- 內部網路存取 (`http://192.168.1.1`)
- 雲端中繼資料 (`http://169.254.169.254/latest/meta-data/`)

### Gopher Protocol
- SMTP 命令執行
- Redis 資料庫存取
- 其他 TCP 服務互動

### 其他協定
- **FTP**: 匿名登入嘗試
- **LDAP**: 目錄服務查詢
- **Dict**: 端口掃描和服務探測

### 自定義 Payloads
- URL 編碼繞過
- IPv6 格式
- 十進位 IP 地址

## 快速開始

### 系統需求
- Node.js 18.0 或更高版本
- npm 或 yarn 套件管理器

### 安裝步驟

1. **克隆專案**
```bash
git clone https://github.com/YOUR_USERNAME/ssrf-management-tool.git
cd ssrf-management-tool
```

2. **安裝依賴**
```bash
npm install
```

3. **啟動開發伺服器**
```bash
npm run dev
```

4. **開啟瀏覽器**
訪問 `http://localhost:5173`

### 建置生產版本

```bash
# 建置專案
npm run build

# 預覽生產版本
npm run preview
```

## 使用指南

### 1. 管理 Payloads
- 點擊「新增 Payload」按鈕建立新的 SSRF payload
- 選擇適當的分類（File Protocol、HTTP Protocol 等）
- 新增描述和標籤以便於管理
- 使用搜尋和篩選功能快速找到所需 payload

### 2. 管理 URLs
- 新增 Source URLs（測試目標）
- 新增 Target URLs（攻擊目標）
- 記錄 URL 描述和測試狀態

### 3. 建立測試案例
- 組合 Source URL、Target URL 和 Payload
- 設定預期結果
- 記錄實際測試結果和狀態

### 4. 匯出報告
- 使用報告匯出功能生成測試報告
- 支援多種格式匯出

## 技術架構

### 前端技術棧
- **React 19**: 現代化前端框架
- **TypeScript**: 型別安全的 JavaScript
- **Material-UI**: 現代化 UI 元件庫
- **Zustand**: 輕量級狀態管理
- **React Router**: 客戶端路由
- **Vite**: 快速建置工具

### 專案結構
```
src/
├── components/         # 可重用元件
│   ├── AdvancedSearch.tsx
│   ├── DataVisualization.tsx
│   ├── Navbar.tsx
│   └── ReportExport.tsx
├── pages/             # 頁面元件
│   ├── Home.tsx
│   ├── Payloads.tsx
│   ├── URLs.tsx
│   ├── TestCases.tsx
│   ├── Settings.tsx
│   └── About.tsx
├── store/             # 狀態管理
│   └── useStore.ts
├── types/             # TypeScript 型別定義
│   └── index.ts
├── utils/             # 工具函數
│   ├── index.ts
│   └── reportGenerator.ts
├── hooks/             # 自定義 Hooks
│   ├── useKeyboardShortcuts.ts
│   ├── usePerformance.ts
│   └── useTheme.ts
└── data/              # 靜態資料
    └── defaultPayloads.ts
```

## 開發指南

### 程式碼風格
- 使用 ESLint 和 Prettier 確保程式碼品質
- 遵循 TypeScript 最佳實踐
- 使用約定式提交 (Conventional Commits)

### 新增功能
1. 在 `src/types/index.ts` 定義型別
2. 在 `src/store/useStore.ts` 新增狀態管理
3. 建立對應的元件和頁面
4. 更新路由設定

### 測試
```bash
# 執行程式碼檢查
npm run lint

# 建置專案
npm run build
```

## 部署

### GitHub Pages
詳細部署說明請參考 [DEPLOYMENT.md](DEPLOYMENT.md)

### 其他平台
- **Netlify**: 支援 Vite 專案的自動部署
- **Vercel**: 提供優秀的 React 支援
- **Firebase Hosting**: Google 的靜態網站託管服務

## 貢獻指南

1. Fork 本專案
2. 建立功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交變更 (`git commit -m 'feat: 新增 AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 開啟 Pull Request

## 授權條款

本專案僅供合法的資安測試和教育用途。使用者需確保：

- 擁有測試目標的適當授權
- 遵守相關法律法規
- 不將此工具用於未經授權的攻擊活動

## 免責聲明

本工具僅供教育和合法的資安測試使用。開發者和維護者不對任何誤用或非法使用承擔責任。使用者需自行確保所有操作符合當地法律法規。

## 聯絡資訊

如有問題或建議，請透過以下方式聯絡：

- 建立 Issue: [GitHub Issues](https://github.com/YOUR_USERNAME/ssrf-management-tool/issues)
- 電子郵件: your-email@example.com

---

**注意**: 請負責任地使用此工具，確保所有測試活動都在合法授權範圍內進行。