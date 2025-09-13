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
  Tabs,
  Tab,
  Fab,
  Tooltip,
  Snackbar,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Search as SearchIcon,
  Link as LinkIcon,
  CheckCircle as CheckIcon,
  Error as ErrorIcon,
  ContentCopy as CopyIcon,
} from '@mui/icons-material';
import useStore from '../store/useStore';
import type { URLRecord, URLType, URLFormData } from '../types';
import { formatDate, isValidUrl } from '../utils';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`url-tabpanel-${index}`}
      aria-labelledby={`url-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

const URLs: React.FC = () => {
  const { sourceUrls, targetUrls, addUrl, updateUrl, deleteUrl } = useStore();
  const [tabValue, setTabValue] = useState(0);
  const [open, setOpen] = useState(false);
  const [editingUrl, setEditingUrl] = useState<URLRecord | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [snackbar, setSnackbar] = useState({ open: false, message: '' });
  const [formData, setFormData] = useState<URLFormData>({
    url: '',
    type: 'source',
    description: '',
  });

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleOpen = (url?: URLRecord) => {
    if (url) {
      setEditingUrl(url);
      setFormData({
        url: url.url,
        type: url.type,
        description: url.description || '',
      });
    } else {
      setEditingUrl(null);
      setFormData({
        url: '',
        type: tabValue === 0 ? 'source' : 'target',
        description: '',
      });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingUrl(null);
    setFormData({
      url: '',
      type: 'source',
      description: '',
    });
  };

  const handleSave = () => {
    // 驗證表單
    if (!formData.url.trim()) {
      setSnackbar({ open: true, message: '請輸入 URL' });
      return;
    }

    if (!isValidUrl(formData.url)) {
      setSnackbar({ open: true, message: '請輸入有效的 URL' });
      return;
    }

    if (editingUrl) {
      updateUrl(editingUrl.id, formData);
      setSnackbar({ open: true, message: 'URL 更新成功' });
    } else {
      addUrl({ ...formData, isActive: true });
      setSnackbar({ open: true, message: 'URL 新增成功' });
    }
    handleClose();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('確定要刪除此 URL 嗎？')) {
      deleteUrl(id);
      setSnackbar({ open: true, message: 'URL 刪除成功' });
    }
  };

  const handleCopy = (url: string) => {
    navigator.clipboard.writeText(url);
    setSnackbar({ open: true, message: 'URL 已複製到剪貼簿' });
  };

  const handleTestUrl = async () => {
    try {
      // 這裡可以實作 URL 測試邏輯
      setSnackbar({ open: true, message: 'URL 測試功能開發中...' });
    } catch {
      setSnackbar({ open: true, message: 'URL 測試失敗' });
    }
  };

  const filteredSourceUrls = sourceUrls.filter((url) =>
    url.url.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (url.description && url.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const filteredTargetUrls = targetUrls.filter((url) =>
    url.url.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (url.description && url.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const renderUrlList = (urls: URLRecord[]) => (
    <Box sx={{ display: 'grid', gap: 2, mb: 2 }}>
      {urls.map((url) => (
        <Card key={url.id} sx={{ '&:hover': { boxShadow: 4 } }}>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
              <Box sx={{ flexGrow: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <LinkIcon color="primary" />
                  <Typography variant="h6" component="div" sx={{ wordBreak: 'break-all' }}>
                    {url.url}
                  </Typography>
                  {isValidUrl(url.url) ? (
                    <CheckIcon color="success" fontSize="small" />
                  ) : (
                    <ErrorIcon color="error" fontSize="small" />
                  )}
                </Box>
                {url.description && (
                  <Typography variant="body2" color="text.secondary" paragraph>
                    {url.description}
                  </Typography>
                )}
              </Box>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Tooltip title="複製">
                  <IconButton size="small" onClick={() => handleCopy(url.url)}>
                    <CopyIcon />
                  </IconButton>
                </Tooltip>
                <Tooltip title="測試">
                  <IconButton size="small" onClick={handleTestUrl}>
                    <CheckIcon />
                  </IconButton>
                </Tooltip>
                <Tooltip title="編輯">
                  <IconButton size="small" onClick={() => handleOpen(url)}>
                    <EditIcon />
                  </IconButton>
                </Tooltip>
                <Tooltip title="刪除">
                  <IconButton size="small" onClick={() => handleDelete(url.id)}>
                    <DeleteIcon />
                  </IconButton>
                </Tooltip>
              </Box>
            </Box>
            
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', alignItems: 'center' }}>
              <Chip
                label={url.type === 'source' ? 'Source URL' : 'Target URL'}
                size="small"
                color={url.type === 'source' ? 'primary' : 'secondary'}
              />
              <Chip
                label={url.isActive ? '啟用' : '停用'}
                size="small"
                color={url.isActive ? 'success' : 'default'}
              />
              {url.lastTested && (
                <Typography variant="caption" color="text.secondary">
                  最後測試：{formatDate(url.lastTested)}
                </Typography>
              )}
              <Typography variant="caption" color="text.secondary" sx={{ ml: 'auto' }}>
                建立於 {formatDate(url.createdAt)}
              </Typography>
            </Box>
          </CardContent>
        </Card>
      ))}
      
      {urls.length === 0 && (
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 4 }}>
            <Typography variant="h6" color="text.secondary">
              沒有找到符合條件的 URLs
            </Typography>
            <Typography variant="body2" color="text.secondary">
              嘗試調整搜尋條件或新增新的 URL
            </Typography>
          </CardContent>
        </Card>
      )}
    </Box>
  );

  return (
    <Container maxWidth={false} sx={{ py: 3, px: 2 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          URLs 管理
        </Typography>
        <Typography variant="body1" color="text.secondary">
          管理 Source URLs 和 Target URLs，追蹤測試目標和來源。
        </Typography>
      </Box>

      {/* 搜尋 */}
      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ py: 2 }}>
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <TextField
              label="搜尋 URLs"
              variant="outlined"
              size="small"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />,
              }}
              sx={{ minWidth: 200 }}
            />
            <Box sx={{ flexGrow: 1 }} />
            <Typography variant="body2" color="text.secondary">
              Source: {filteredSourceUrls.length} | Target: {filteredTargetUrls.length}
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* 標籤頁 */}
      <Card>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={tabValue} onChange={handleTabChange} aria-label="URL tabs">
            <Tab label={`Source URLs (${filteredSourceUrls.length})`} />
            <Tab label={`Target URLs (${filteredTargetUrls.length})`} />
          </Tabs>
        </Box>
        
        <TabPanel value={tabValue} index={0}>
          {renderUrlList(filteredSourceUrls)}
        </TabPanel>
        
        <TabPanel value={tabValue} index={1}>
          {renderUrlList(filteredTargetUrls)}
        </TabPanel>
      </Card>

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
          {editingUrl ? '編輯 URL' : '新增 URL'}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
            <FormControl fullWidth>
              <InputLabel>類型</InputLabel>
              <Select
                value={formData.type}
                label="類型"
                onChange={(e) => setFormData({ ...formData, type: e.target.value as URLType })}
              >
                <MenuItem value="source">Source URL</MenuItem>
                <MenuItem value="target">Target URL</MenuItem>
              </Select>
            </FormControl>
            <TextField
              label="URL"
              value={formData.url}
              onChange={(e) => setFormData({ ...formData, url: e.target.value })}
              fullWidth
              required
              helperText="輸入完整的 URL，例如：http://example.com/api"
            />
            <TextField
              label="描述"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              fullWidth
              multiline
              rows={2}
              helperText="可選：描述此 URL 的用途"
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>取消</Button>
          <Button onClick={handleSave} variant="contained">
            {editingUrl ? '更新' : '新增'}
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

export default URLs;
