import React, { useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Divider,
  Alert,
} from '@mui/material';
import {
  Download as DownloadIcon,
  TableChart as CsvIcon,
  Code as HtmlIcon,
  Description as JsonIcon,
} from '@mui/icons-material';
import type { SSRFPayload, URLRecord, TestCase } from '../types';
import { generateReportData, downloadHTMLReport, downloadCSVReport } from '../utils/reportGenerator';
import { downloadJSON } from '../utils';

interface ReportExportProps {
  payloads: SSRFPayload[];
  sourceUrls: URLRecord[];
  targetUrls: URLRecord[];
  testCases: TestCase[];
}

const ReportExport: React.FC<ReportExportProps> = ({
  payloads,
  sourceUrls,
  targetUrls,
  testCases,
}) => {
  const [open, setOpen] = useState(false);
  const [format, setFormat] = useState<'html' | 'csv' | 'json'>('html');
  const [includeData, setIncludeData] = useState({
    payloads: true,
    urls: true,
    testCases: true,
    summary: true,
  });
  const [isGenerating, setIsGenerating] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleExport = async () => {
    setIsGenerating(true);
    
    try {
      const reportData = generateReportData(payloads, sourceUrls, targetUrls, testCases);
      
      // 根據選擇的資料類型過濾資料
      const filteredData = {
        ...reportData,
        payloads: includeData.payloads ? reportData.payloads : [],
        sourceUrls: includeData.urls ? reportData.sourceUrls : [],
        targetUrls: includeData.urls ? reportData.targetUrls : [],
        testCases: includeData.testCases ? reportData.testCases : [],
        summary: includeData.summary ? reportData.summary : {
          totalPayloads: 0,
          totalUrls: 0,
          totalTestCases: 0,
          successRate: 0,
          statusDistribution: {},
          categoryDistribution: {},
        },
      };

      const timestamp = new Date().toISOString().split('T')[0];
      
      switch (format) {
        case 'html':
          downloadHTMLReport(filteredData, `ssrf-report-${timestamp}.html`);
          break;
        case 'csv':
          downloadCSVReport(filteredData, `ssrf-report-${timestamp}.csv`);
          break;
        case 'json':
          downloadJSON(filteredData, `ssrf-report-${timestamp}.json`);
          break;
      }
      
      handleClose();
    } catch (error) {
      console.error('匯出報告時發生錯誤:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const formatOptions = [
    { value: 'html', label: 'HTML 報告', icon: <HtmlIcon />, description: '包含圖表和完整格式的網頁報告' },
    { value: 'csv', label: 'CSV 檔案', icon: <CsvIcon />, description: '可在 Excel 中開啟的表格資料' },
    { value: 'json', label: 'JSON 資料', icon: <JsonIcon />, description: '原始資料格式，用於備份或整合' },
  ];

  return (
    <>
      <Card>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <DownloadIcon sx={{ mr: 1, color: 'primary.main' }} />
            <Typography variant="h6">
              測試報告匯出
            </Typography>
          </Box>
          
          <Typography variant="body2" color="text.secondary" paragraph>
            生成並下載 SSRF 測試報告，包含統計資料、測試案例詳情和視覺化圖表。
          </Typography>

          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            {formatOptions.map((option) => (
              <Button
                key={option.value}
                variant="outlined"
                startIcon={option.icon}
                onClick={() => {
                  setFormat(option.value as 'html' | 'csv' | 'json');
                  handleOpen();
                }}
                sx={{ minWidth: 150 }}
              >
                {option.label}
              </Button>
            ))}
          </Box>

          <Alert severity="info" sx={{ mt: 2 }}>
            <Typography variant="body2">
              <strong>提示：</strong>
              <br />
              • HTML 報告包含完整的視覺化圖表和格式化表格
              <br />
              • CSV 檔案適合在 Excel 中進行進一步分析
              <br />
              • JSON 格式適合資料備份和系統整合
            </Typography>
          </Alert>
        </CardContent>
      </Card>

      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogTitle>
          匯出測試報告
        </DialogTitle>
        <DialogContent>
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              選擇格式
            </Typography>
            <FormControl fullWidth>
              <InputLabel>報告格式</InputLabel>
              <Select
                value={format}
                label="報告格式"
                onChange={(e) => setFormat(e.target.value as 'html' | 'csv' | 'json')}
              >
                {formatOptions.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                      {option.icon}
                      <Box sx={{ ml: 1 }}>
                        <Typography variant="body1">{option.label}</Typography>
                        <Typography variant="caption" color="text.secondary">
                          {option.description}
                        </Typography>
                      </Box>
                    </Box>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>

          <Divider sx={{ my: 2 }} />

          <Box>
            <Typography variant="h6" gutterBottom>
              包含資料
            </Typography>
            <FormGroup>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={includeData.summary}
                    onChange={(e) => setIncludeData({ ...includeData, summary: e.target.checked })}
                  />
                }
                label="統計摘要"
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={includeData.payloads}
                    onChange={(e) => setIncludeData({ ...includeData, payloads: e.target.checked })}
                  />
                }
                label={`Payloads (${payloads.length} 個)`}
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={includeData.urls}
                    onChange={(e) => setIncludeData({ ...includeData, urls: e.target.checked })}
                  />
                }
                label={`URLs (${sourceUrls.length + targetUrls.length} 個)`}
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={includeData.testCases}
                    onChange={(e) => setIncludeData({ ...includeData, testCases: e.target.checked })}
                  />
                }
                label={`測試案例 (${testCases.length} 個)`}
              />
            </FormGroup>
          </Box>

          {format === 'html' && (
            <Alert severity="info" sx={{ mt: 2 }}>
              HTML 報告將包含視覺化圖表、統計摘要和完整的資料表格。
            </Alert>
          )}

          {format === 'csv' && (
            <Alert severity="info" sx={{ mt: 2 }}>
              CSV 檔案將包含測試案例和 Payloads 的詳細資料，適合在 Excel 中分析。
            </Alert>
          )}

          {format === 'json' && (
            <Alert severity="info" sx={{ mt: 2 }}>
              JSON 格式包含所有原始資料，適合備份或與其他系統整合。
            </Alert>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} disabled={isGenerating}>
            取消
          </Button>
          <Button
            onClick={handleExport}
            variant="contained"
            startIcon={<DownloadIcon />}
            disabled={isGenerating || (!includeData.payloads && !includeData.urls && !includeData.testCases && !includeData.summary)}
          >
            {isGenerating ? '生成中...' : '下載報告'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default ReportExport;
