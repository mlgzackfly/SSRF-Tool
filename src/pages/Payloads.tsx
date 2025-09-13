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
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Search as SearchIcon,
  ContentCopy as CopyIcon,
} from '@mui/icons-material';
import useStore from '../store/useStore';
import type { SSRFPayload, PayloadCategory, PayloadFormData } from '../types';
import { formatDate, getCategoryColor, validatePayload } from '../utils';

const Payloads: React.FC = () => {
  const { payloads, addPayload, updatePayload, deletePayload } = useStore();
  const [open, setOpen] = useState(false);
  const [editingPayload, setEditingPayload] = useState<SSRFPayload | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<PayloadCategory | 'all'>('all');
  const [snackbar, setSnackbar] = useState({ open: false, message: '' });
  const [formData, setFormData] = useState<PayloadFormData>({
    name: '',
    description: '',
    payload: '',
    category: 'custom',
    tags: [],
  });

  const handleOpen = (payload?: SSRFPayload) => {
    if (payload) {
      setEditingPayload(payload);
      setFormData({
        name: payload.name,
        description: payload.description,
        payload: payload.payload,
        category: payload.category,
        tags: payload.tags,
      });
    } else {
      setEditingPayload(null);
      setFormData({
        name: '',
        description: '',
        payload: '',
        category: 'custom',
        tags: [],
      });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingPayload(null);
    setFormData({
      name: '',
      description: '',
      payload: '',
      category: 'custom',
      tags: [],
    });
  };

  const handleSave = () => {
    // 驗證表單
    if (!formData.name.trim() || !formData.payload.trim()) {
      setSnackbar({ open: true, message: '請填寫必要欄位' });
      return;
    }

    const validation = validatePayload(formData.payload);
    if (!validation.isValid) {
      setSnackbar({ open: true, message: validation.error || 'Payload 格式錯誤' });
      return;
    }

    if (editingPayload) {
      updatePayload(editingPayload.id, formData);
      setSnackbar({ open: true, message: 'Payload 更新成功' });
    } else {
      addPayload(formData);
      setSnackbar({ open: true, message: 'Payload 新增成功' });
    }
    handleClose();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('確定要刪除此 Payload 嗎？')) {
      deletePayload(id);
      setSnackbar({ open: true, message: 'Payload 刪除成功' });
    }
  };

  const handleCopy = (payload: string) => {
    navigator.clipboard.writeText(payload);
    setSnackbar({ open: true, message: 'Payload 已複製到剪貼簿' });
  };

  const filteredPayloads = payloads.filter((payload) => {
    const matchesSearch = payload.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payload.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payload.payload.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || payload.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const categories: { value: PayloadCategory | 'all'; label: string }[] = [
    { value: 'all', label: '全部' },
    { value: 'file_protocol', label: 'File Protocol' },
    { value: 'http_protocol', label: 'HTTP Protocol' },
    { value: 'gopher_protocol', label: 'Gopher Protocol' },
    { value: 'ftp_protocol', label: 'FTP Protocol' },
    { value: 'ldap_protocol', label: 'LDAP Protocol' },
    { value: 'dict_protocol', label: 'Dict Protocol' },
    { value: 'custom', label: '自定義' },
  ];

  return (
    <Container maxWidth={false} sx={{ py: 3, px: 2 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          SSRF Payloads 管理
        </Typography>
        <Typography variant="body1" color="text.secondary">
          管理各種 SSRF 攻擊 payload，包括檔案協定、HTTP 協定、Gopher 協定等。
        </Typography>
      </Box>

      {/* 搜尋和篩選 */}
      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ py: 2 }}>
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
            <TextField
              label="搜尋 Payloads"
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
              <InputLabel>分類</InputLabel>
              <Select
                value={categoryFilter}
                label="分類"
                onChange={(e) => setCategoryFilter(e.target.value as PayloadCategory | 'all')}
              >
                {categories.map((category) => (
                  <MenuItem key={category.value} value={category.value}>
                    {category.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <Box sx={{ flexGrow: 1 }} />
            <Typography variant="body2" color="text.secondary">
              共 {filteredPayloads.length} 個 Payloads
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Payloads 列表 */}
      <Box sx={{ display: 'grid', gap: 2, mb: 2 }}>
        {filteredPayloads.map((payload) => (
          <Card key={payload.id} sx={{ '&:hover': { boxShadow: 4 } }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                <Box>
                  <Typography variant="h6" gutterBottom>
                    {payload.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" paragraph>
                    {payload.description}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Tooltip title="編輯">
                    <IconButton size="small" onClick={() => handleOpen(payload)}>
                      <EditIcon />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="刪除">
                    <IconButton size="small" onClick={() => handleDelete(payload.id)}>
                      <DeleteIcon />
                    </IconButton>
                  </Tooltip>
                </Box>
              </Box>
              
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Payload:
                </Typography>
                <Box
                  sx={{
                    p: 2,
                    bgcolor: 'action.hover',
                    color: 'text.primary',
                    borderRadius: 1,
                    fontFamily: 'monospace',
                    fontSize: '0.875rem',
                    wordBreak: 'break-all',
                    position: 'relative',
                    border: '1px solid',
                    borderColor: 'divider',
                  }}
                >
                  {payload.payload}
                  <IconButton
                    size="small"
                    onClick={() => handleCopy(payload.payload)}
                    sx={{ position: 'absolute', top: 4, right: 4 }}
                  >
                    <CopyIcon fontSize="small" />
                  </IconButton>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', alignItems: 'center' }}>
                <Chip
                  label={categories.find(c => c.value === payload.category)?.label}
                  size="small"
                  sx={{ bgcolor: getCategoryColor(payload.category), color: 'white' }}
                />
                {payload.tags.map((tag, index) => (
                  <Chip key={index} label={tag} size="small" variant="outlined" />
                ))}
                <Typography variant="caption" color="text.secondary" sx={{ ml: 'auto' }}>
                  建立於 {formatDate(payload.createdAt)}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>

      {filteredPayloads.length === 0 && (
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 4 }}>
            <Typography variant="h6" color="text.secondary">
              沒有找到符合條件的 Payloads
            </Typography>
            <Typography variant="body2" color="text.secondary">
              嘗試調整搜尋條件或新增新的 Payload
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
          {editingPayload ? '編輯 Payload' : '新增 Payload'}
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
            <FormControl fullWidth>
              <InputLabel>分類</InputLabel>
              <Select
                value={formData.category}
                label="分類"
                onChange={(e) => setFormData({ ...formData, category: e.target.value as PayloadCategory })}
              >
                {categories.slice(1).map((category) => (
                  <MenuItem key={category.value} value={category.value}>
                    {category.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              label="Payload"
              value={formData.payload}
              onChange={(e) => setFormData({ ...formData, payload: e.target.value })}
              fullWidth
              multiline
              rows={4}
              required
              helperText="輸入 SSRF payload，例如：file:///etc/passwd"
            />
            <TextField
              label="標籤 (用逗號分隔)"
              value={formData.tags.join(', ')}
              onChange={(e) => setFormData({ 
                ...formData, 
                tags: e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag) 
              })}
              fullWidth
              helperText="例如：linux, file, passwd"
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>取消</Button>
          <Button onClick={handleSave} variant="contained">
            {editingPayload ? '更新' : '新增'}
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

export default Payloads;
