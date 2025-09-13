import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Button,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Fab,
  Tooltip,
  Snackbar,
  Alert,
  LinearProgress,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Search as SearchIcon,
  PlayArrow as PlayIcon,
  Stop as StopIcon,
  CheckCircle as SuccessIcon,
  Error as ErrorIcon,
  Schedule as PendingIcon,
} from '@mui/icons-material';
import useStore from '../store/useStore';
import type { TestCase, TestStatus, TestCaseFormData } from '../types';
import { formatDate, getStatusColor } from '../utils';

const TestCases: React.FC = () => {
  const { testCases, payloads, addTestCase, updateTestCase, deleteTestCase } = useStore();
  const [open, setOpen] = useState(false);
  const [editingTestCase, setEditingTestCase] = useState<TestCase | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<TestStatus | 'all'>('all');
  const [snackbar, setSnackbar] = useState({ open: false, message: '' });
  const [formData, setFormData] = useState<TestCaseFormData>({
    name: '',
    description: '',
    sourceUrl: '',
    targetUrl: '',
    payloadId: '',
    expectedResult: '',
  });

  const handleOpen = (testCase?: TestCase) => {
    if (testCase) {
      setEditingTestCase(testCase);
      setFormData({
        name: testCase.name,
        description: testCase.description,
        sourceUrl: testCase.sourceUrl,
        targetUrl: testCase.targetUrl,
        payloadId: testCase.payloadId,
        expectedResult: testCase.expectedResult,
      });
    } else {
      setEditingTestCase(null);
      setFormData({
        name: '',
        description: '',
        sourceUrl: '',
        targetUrl: '',
        payloadId: '',
        expectedResult: '',
      });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingTestCase(null);
    setFormData({
      name: '',
      description: '',
      sourceUrl: '',
      targetUrl: '',
      payloadId: '',
      expectedResult: '',
    });
  };

  const handleSave = () => {
    // 驗證表單
    if (!formData.name.trim() || !formData.sourceUrl.trim() || !formData.targetUrl.trim() || !formData.payloadId) {
      setSnackbar({ open: true, message: '請填寫必要欄位' });
      return;
    }

    if (editingTestCase) {
      updateTestCase(editingTestCase.id, formData);
      setSnackbar({ open: true, message: '測試案例更新成功' });
    } else {
      addTestCase({ ...formData, status: 'pending' });
      setSnackbar({ open: true, message: '測試案例新增成功' });
    }
    handleClose();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('確定要刪除此測試案例嗎？')) {
      deleteTestCase(id);
      setSnackbar({ open: true, message: '測試案例刪除成功' });
    }
  };

  const handleRunTest = async (testCase: TestCase) => {
    // 更新狀態為運行中
    updateTestCase(testCase.id, { status: 'running' });
    
    try {
      // 這裡可以實作實際的測試邏輯
      // 模擬測試執行
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // 模擬測試結果
      const isSuccess = Math.random() > 0.3; // 70% 成功率
      updateTestCase(testCase.id, {
        status: isSuccess ? 'success' : 'failed',
        actualResult: isSuccess ? '測試成功：發現 SSRF 漏洞' : '測試失敗：未發現漏洞',
      });
      
      setSnackbar({ 
        open: true, 
        message: isSuccess ? '測試成功' : '測試失敗' 
      });
    } catch (error) {
      updateTestCase(testCase.id, {
        status: 'error',
        actualResult: '測試錯誤：' + (error as Error).message,
      });
      setSnackbar({ open: true, message: '測試執行錯誤' });
    }
  };

  const handleStopTest = (testCase: TestCase) => {
    updateTestCase(testCase.id, { status: 'pending' });
    setSnackbar({ open: true, message: '測試已停止' });
  };

  const getStatusIcon = (status: TestStatus) => {
    switch (status) {
      case 'success':
        return <SuccessIcon color="success" />;
      case 'failed':
        return <ErrorIcon color="error" />;
      case 'running':
        return <LinearProgress sx={{ width: 20, height: 20, borderRadius: '50%' }} />;
      case 'error':
        return <ErrorIcon color="error" />;
      default:
        return <PendingIcon color="action" />;
    }
  };

  const getStatusText = (status: TestStatus) => {
    switch (status) {
      case 'success':
        return '成功';
      case 'failed':
        return '失敗';
      case 'running':
        return '運行中';
      case 'error':
        return '錯誤';
      default:
        return '待執行';
    }
  };

  const filteredTestCases = testCases.filter((testCase) => {
    const matchesSearch = testCase.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         testCase.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || testCase.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const statusOptions: { value: TestStatus | 'all'; label: string }[] = [
    { value: 'all', label: '全部' },
    { value: 'pending', label: '待執行' },
    { value: 'running', label: '運行中' },
    { value: 'success', label: '成功' },
    { value: 'failed', label: '失敗' },
    { value: 'error', label: '錯誤' },
  ];

  return (
    <Container maxWidth={false} sx={{ py: 3, px: 2 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          測試案例管理
        </Typography>
        <Typography variant="body1" color="text.secondary">
          建立和管理測試案例，組合 Payloads 和 URLs 進行系統化測試。
        </Typography>
      </Box>

      {/* 搜尋和篩選 */}
      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ py: 2 }}>
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
            <TextField
              label="搜尋測試案例"
              variant="outlined"
              size="small"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />,
              }}
              sx={{ minWidth: 200 }}
            />
            <FormControl size="small" sx={{ minWidth: 120 }}>
              <InputLabel>狀態</InputLabel>
              <Select
                value={statusFilter}
                label="狀態"
                onChange={(e) => setStatusFilter(e.target.value as TestStatus | 'all')}
              >
                {statusOptions.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <Box sx={{ flexGrow: 1 }} />
            <Typography variant="body2" color="text.secondary">
              共 {filteredTestCases.length} 個測試案例
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* 測試案例列表 */}
      <Box sx={{ display: 'grid', gap: 2, mb: 2 }}>
        {filteredTestCases.map((testCase) => {
          const payload = payloads.find(p => p.id === testCase.payloadId);
          return (
            <Card key={testCase.id} sx={{ '&:hover': { boxShadow: 4 } }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Box sx={{ flexGrow: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      {getStatusIcon(testCase.status)}
                      <Typography variant="h6" component="div">
                        {testCase.name}
                      </Typography>
                      <Chip
                        label={getStatusText(testCase.status)}
                        size="small"
                        sx={{ bgcolor: getStatusColor(testCase.status), color: 'white' }}
                      />
                    </Box>
                    <Typography variant="body2" color="text.secondary" paragraph>
                      {testCase.description}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    {testCase.status === 'running' ? (
                      <Tooltip title="停止測試">
                        <IconButton size="small" onClick={() => handleStopTest(testCase)}>
                          <StopIcon />
                        </IconButton>
                      </Tooltip>
                    ) : (
                      <Tooltip title="執行測試">
                        <IconButton size="small" onClick={() => handleRunTest(testCase)}>
                          <PlayIcon />
                        </IconButton>
                      </Tooltip>
                    )}
                    <Tooltip title="編輯">
                      <IconButton size="small" onClick={() => handleOpen(testCase)}>
                        <EditIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="刪除">
                      <IconButton size="small" onClick={() => handleDelete(testCase.id)}>
                        <DeleteIcon />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </Box>
                
                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    測試配置:
                  </Typography>
                  <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Source URL:
                      </Typography>
                      <Typography variant="body2" sx={{ fontFamily: 'monospace', wordBreak: 'break-all' }}>
                        {testCase.sourceUrl}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Target URL:
                      </Typography>
                      <Typography variant="body2" sx={{ fontFamily: 'monospace', wordBreak: 'break-all' }}>
                        {testCase.targetUrl}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Payload:
                      </Typography>
                      <Typography variant="body2" sx={{ fontFamily: 'monospace', wordBreak: 'break-all' }}>
                        {payload?.name || '未知 Payload'}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        預期結果:
                      </Typography>
                      <Typography variant="body2">
                        {testCase.expectedResult}
                      </Typography>
                    </Box>
                  </Box>
                </Box>

                {testCase.actualResult && (
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      實際結果:
                    </Typography>
                    <Alert 
                      severity={testCase.status === 'success' ? 'success' : 'error'}
                      sx={{ fontFamily: 'monospace' }}
                    >
                      {testCase.actualResult}
                    </Alert>
                  </Box>
                )}

                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', alignItems: 'center' }}>
                  <Typography variant="caption" color="text.secondary" sx={{ ml: 'auto' }}>
                    建立於 {formatDate(testCase.createdAt)}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          );
        })}
      </Box>

      {filteredTestCases.length === 0 && (
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 4 }}>
            <Typography variant="h6" color="text.secondary">
              沒有找到符合條件的測試案例
            </Typography>
            <Typography variant="body2" color="text.secondary">
              嘗試調整搜尋條件或新增新的測試案例
            </Typography>
          </CardContent>
        </Card>
      )}

      {/* 新增按鈕 */}
      <Fab
        color="primary"
        aria-label="add"
        sx={{ position: 'fixed', bottom: 24, right: 24, zIndex: 1000 }}
        onClick={() => handleOpen()}
      >
        <AddIcon />
      </Fab>

      {/* 新增/編輯對話框 */}
      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogTitle>
          {editingTestCase ? '編輯測試案例' : '新增測試案例'}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
            <TextField
              label="名稱"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              fullWidth
              required
            />
            <TextField
              label="描述"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              fullWidth
              multiline
              rows={2}
            />
            <TextField
              label="Source URL"
              value={formData.sourceUrl}
              onChange={(e) => setFormData({ ...formData, sourceUrl: e.target.value })}
              fullWidth
              required
              helperText="觸發 SSRF 的頁面 URL"
            />
            <TextField
              label="Target URL"
              value={formData.targetUrl}
              onChange={(e) => setFormData({ ...formData, targetUrl: e.target.value })}
              fullWidth
              required
              helperText="SSRF 攻擊目標 URL"
            />
            <FormControl fullWidth required>
              <InputLabel>Payload</InputLabel>
              <Select
                value={formData.payloadId}
                label="Payload"
                onChange={(e) => setFormData({ ...formData, payloadId: e.target.value })}
              >
                {payloads.map((payload) => (
                  <MenuItem key={payload.id} value={payload.id}>
                    {payload.name} - {payload.payload}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              label="預期結果"
              value={formData.expectedResult}
              onChange={(e) => setFormData({ ...formData, expectedResult: e.target.value })}
              fullWidth
              multiline
              rows={2}
              helperText="描述預期的測試結果"
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>取消</Button>
          <Button onClick={handleSave} variant="contained">
            {editingTestCase ? '更新' : '新增'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* 通知 */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        message={snackbar.message}
      />
    </Container>
  );
};

export default TestCases;
