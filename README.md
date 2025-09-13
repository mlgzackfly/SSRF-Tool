# SSRF 管理工具

一個專為滲透測試工程師設計的 SSRF (Server-Side Request Forgery) 管理工具，幫助管理和測試各種 SSRF 攻擊載荷。

## 功能特色

- **Payload 管理**：建立和管理各種 SSRF 攻擊載荷
- **URL 管理**：記錄和管理 Source URLs 和 Target URLs
- **測試案例管理**：建立和執行系統化測試
- **資料持久化**：使用 LocalStorage 儲存資料
- **響應式設計**：支援各種裝置和螢幕尺寸
- **現代化 UI**：基於 Material-UI 的美觀介面

## 技術堆疊

- **前端框架**：React 18 + TypeScript
- **建置工具**：Vite
- **UI 庫**：Material-UI (MUI)
- **狀態管理**：Zustand
- **路由**：React Router
- **部署**：GitHub Pages

## 快速開始

### 本地開發

1. 複製專案
```bash
git clone <repository-url>
cd ssrf-management-tool
```

2. 安裝依賴
```bash
npm install
```

3. 啟動開發伺服器
```bash
npm run dev
```

4. 開啟瀏覽器訪問 `http://localhost:5173`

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
src/
├── components/          # React 元件
├── pages/              # 頁面元件
├── hooks/              # 自定義 Hooks
├── store/              # 狀態管理 (Zustand)
├── utils/              # 工具函數
├── types/              # TypeScript 型別定義
├── data/               # 靜態資料檔案
└── App.tsx             # 主應用程式元件
```

## 使用說明

### 1. 管理 Payloads

- 查看預設的 SSRF payloads
- 新增自定義 payloads
- 編輯和刪除現有 payloads
- 按分類和標籤篩選

### 2. 管理 URLs

- 新增 Source URLs（觸發 SSRF 的頁面）
- 新增 Target URLs（SSRF 攻擊目標）
- URL 驗證和狀態檢查
- 分類管理

### 3. 建立測試案例

- 組合 Payloads 和 URLs
- 記錄測試結果
- 生成測試報告
- 追蹤測試進度

## 安全提醒

⚠️ **重要**：此工具僅供合法的資安測試使用。

- 使用者需確保擁有適當的授權
- 所有操作應符合相關法律法規
- 請勿將此工具用於未經授權的攻擊活動
- 建議在隔離的測試環境中使用

## 開發

### 可用腳本

- `npm run dev` - 啟動開發伺服器
- `npm run build` - 建置生產版本
- `npm run preview` - 預覽生產版本
- `npm run lint` - 執行 ESLint 檢查
- `npm run lint:fix` - 自動修復 ESLint 問題

### 貢獻指南

1. Fork 此專案
2. 建立功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交變更 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 開啟 Pull Request

## 授權

此專案採用 MIT 授權條款。詳見 [LICENSE](LICENSE) 檔案。

## 免責聲明

此工具僅供教育和合法的資安測試用途。開發者不對任何濫用行為負責。使用者需自行承擔使用風險，並確保遵守所有適用的法律法規。