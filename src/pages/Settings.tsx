import React, { useState, useRef } from 'react';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Button,
  Alert,
  Snackbar,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
} from '@mui/material';
import {
  Download as DownloadIcon,
  Upload as UploadIcon,
  Delete as DeleteIcon,
  Info as InfoIcon,
  Warning as WarningIcon,
  CheckCircle as CheckIcon,
} from '@mui/icons-material';
import useStore from '../store/useStore';
import { downloadJSON, importJSON } from '../utils';
import type { AppState } from '../types';
import { useTheme } from '../hooks/useTheme';
import DataVisualization from '../components/DataVisualization';
import ReportExport from '../components/ReportExport';

const Settings: React.FC = () => {
  const { exportData, importData, clearAllData, payloads, sourceUrls, targetUrls, testCases } = useStore();
  const { mode, isDark, setTheme } = useTheme();
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' | 'warning' | 'info' });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExport = () => {
    try {
      const data = exportData();
      downloadJSON(data, `ssrf-data-${new Date().toISOString().split('T')[0]}.json`);
      setSnackbar({ open: true, message: '資料匯出成功', severity: 'success' });
    } catch {
      setSnackbar({ open: true, message: '資料匯出失敗', severity: 'error' });
    }
  };

  const handleImport = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const data = await importJSON(file);
      importData(data as AppState);
      setSnackbar({ open: true, message: '資料匯入成功', severity: 'success' });
    } catch {
      setSnackbar({ open: true, message: '資料匯入失敗，請檢查檔案格式', severity: 'error' });
    }
    
    // 清空 input 值，允許重複選擇同一檔案
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleClearData = () => {
    if (window.confirm('確定要清除所有資料嗎？此操作無法復原！')) {
      clearAllData();
      setSnackbar({ open: true, message: '所有資料已清除', severity: 'warning' });
    }
  };


  return (
    <Container maxWidth={false} sx={{ py: 3, px: 2 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          設定
        </Typography>
        <Typography variant="body1" color="text.secondary">
          管理應用程式設定、資料匯入匯出和其他選項。
        </Typography>
      </Box>

      {/* 資料視覺化 */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            資料視覺化
          </Typography>
          <DataVisualization
            payloads={payloads}
            sourceUrls={sourceUrls}
            targetUrls={targetUrls}
            testCases={testCases}
          />
        </CardContent>
      </Card>

      {/* 報告匯出 */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <ReportExport
            payloads={payloads}
            sourceUrls={sourceUrls}
            targetUrls={targetUrls}
            testCases={testCases}
          />
        </CardContent>
      </Card>

      {/* 主題設定 */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            主題設定
          </Typography>
          <Typography variant="body2" color="text.secondary" paragraph>
            選擇您偏好的應用程式主題。
          </Typography>
          
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Button
              variant={mode === 'light' ? 'contained' : 'outlined'}
              onClick={() => setTheme('light')}
              startIcon={<CheckIcon />}
            >
              淺色模式
            </Button>
            <Button
              variant={mode === 'dark' ? 'contained' : 'outlined'}
              onClick={() => setTheme('dark')}
              startIcon={<CheckIcon />}
            >
              深色模式
            </Button>
            <Button
              variant={mode === 'system' ? 'contained' : 'outlined'}
              onClick={() => setTheme('system')}
              startIcon={<CheckIcon />}
            >
              跟隨系統
            </Button>
          </Box>
          
          <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
            目前主題：{mode === 'light' ? '淺色模式' : mode === 'dark' ? '深色模式' : '跟隨系統'}
            {mode === 'system' && ` (${isDark ? '深色' : '淺色'})`}
          </Typography>
        </CardContent>
      </Card>

      {/* 鍵盤快捷鍵 */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            鍵盤快捷鍵
          </Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2 }}>
            <Box>
              <Typography variant="subtitle2" gutterBottom>
                導航
              </Typography>
              <List>
                <ListItem sx={{ py: 0.5 }}>
                  <ListItemText
                    primary="Ctrl/Cmd + 1"
                    secondary="首頁"
                  />
                </ListItem>
                <ListItem sx={{ py: 0.5 }}>
                  <ListItemText
                    primary="Ctrl/Cmd + 2"
                    secondary="Payloads"
                  />
                </ListItem>
                <ListItem sx={{ py: 0.5 }}>
                  <ListItemText
                    primary="Ctrl/Cmd + 3"
                    secondary="URLs"
                  />
                </ListItem>
                <ListItem sx={{ py: 0.5 }}>
                  <ListItemText
                    primary="Ctrl/Cmd + 4"
                    secondary="測試案例"
                  />
                </ListItem>
                <ListItem sx={{ py: 0.5 }}>
                  <ListItemText
                    primary="Ctrl/Cmd + 5"
                    secondary="設定"
                  />
                </ListItem>
              </List>
            </Box>
            <Box>
              <Typography variant="subtitle2" gutterBottom>
                功能
              </Typography>
              <List>
                <ListItem sx={{ py: 0.5 }}>
                  <ListItemText
                    primary="Ctrl/Cmd + T"
                    secondary="切換主題"
                  />
                </ListItem>
                <ListItem sx={{ py: 0.5 }}>
                  <ListItemText
                    primary="Ctrl/Cmd + N"
                    secondary="新增項目"
                  />
                </ListItem>
                <ListItem sx={{ py: 0.5 }}>
                  <ListItemText
                    primary="Ctrl/Cmd + F"
                    secondary="聚焦搜尋框"
                  />
                </ListItem>
                <ListItem sx={{ py: 0.5 }}>
                  <ListItemText
                    primary="Escape"
                    secondary="關閉對話框"
                  />
                </ListItem>
              </List>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* 資料管理 */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            資料管理
          </Typography>
          <Typography variant="body2" color="text.secondary" paragraph>
            匯入匯出您的 SSRF 管理資料，包括 Payloads、URLs 和測試案例。
          </Typography>
          
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 2 }}>
            <Button
              variant="contained"
              startIcon={<DownloadIcon />}
              onClick={handleExport}
              disabled={payloads.length === 0 && sourceUrls.length === 0 && targetUrls.length === 0 && testCases.length === 0}
            >
              匯出資料
            </Button>
            <Button
              variant="outlined"
              startIcon={<UploadIcon />}
              onClick={handleImport}
            >
              匯入資料
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />
          </Box>

          <Alert severity="info" sx={{ mb: 2 }}>
            <Typography variant="body2">
              <strong>匯出格式：</strong> JSON 格式，包含所有 Payloads、URLs 和測試案例資料
            </Typography>
          </Alert>
        </CardContent>
      </Card>

      {/* 危險操作 */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom color="error">
            危險操作
          </Typography>
          <Typography variant="body2" color="text.secondary" paragraph>
            以下操作會永久刪除資料，請謹慎使用。
          </Typography>
          
          <Button
            variant="outlined"
            color="error"
            startIcon={<DeleteIcon />}
            onClick={handleClearData}
            disabled={payloads.length === 0 && sourceUrls.length === 0 && targetUrls.length === 0 && testCases.length === 0}
          >
            清除所有資料
          </Button>

          <Alert severity="warning" sx={{ mt: 2 }}>
            <Typography variant="body2">
              <strong>警告：</strong>此操作將永久刪除所有資料，包括 Payloads、URLs 和測試案例。此操作無法復原！
            </Typography>
          </Alert>
        </CardContent>
      </Card>

      {/* 應用程式資訊 */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            應用程式資訊
          </Typography>
          <List>
            <ListItem>
              <ListItemIcon>
                <InfoIcon />
              </ListItemIcon>
              <ListItemText
                primary="版本"
                secondary="1.0.0"
              />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <InfoIcon />
              </ListItemIcon>
              <ListItemText
                primary="技術堆疊"
                secondary="React + TypeScript + Material-UI + Zustand"
              />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <InfoIcon />
              </ListItemIcon>
              <ListItemText
                primary="資料儲存"
                secondary="LocalStorage (瀏覽器本地儲存)"
              />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <InfoIcon />
              </ListItemIcon>
              <ListItemText
                primary="部署平台"
                secondary="GitHub Pages"
              />
            </ListItem>
          </List>
        </CardContent>
      </Card>

      {/* 使用說明 */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            使用說明
          </Typography>
          <List>
            <ListItem>
              <ListItemIcon>
                <CheckIcon color="success" />
              </ListItemIcon>
              <ListItemText
                primary="資料安全"
                secondary="所有資料都儲存在您的瀏覽器本地，不會上傳到任何伺服器"
              />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <CheckIcon color="success" />
              </ListItemIcon>
              <ListItemText
                primary="資料備份"
                secondary="建議定期匯出資料進行備份，避免資料遺失"
              />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <WarningIcon color="warning" />
              </ListItemIcon>
              <ListItemText
                primary="合法使用"
                secondary="此工具僅供合法的資安測試使用，請確保擁有適當的授權"
              />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <InfoIcon color="info" />
              </ListItemIcon>
              <ListItemText
                primary="瀏覽器支援"
                secondary="建議使用現代瀏覽器（Chrome、Firefox、Safari、Edge）"
              />
            </ListItem>
          </List>
        </CardContent>
      </Card>

      {/* 通知 */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default Settings;
