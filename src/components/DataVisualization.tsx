import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  LinearProgress,
  Chip,
} from '@mui/material';
import {
  Security as SecurityIcon,
  Link as LinkIcon,
  PlaylistPlay as TestIcon,
  TrendingUp as TrendingUpIcon,
} from '@mui/icons-material';
import type { SSRFPayload, URLRecord, TestCase } from '../types';

interface DataVisualizationProps {
  payloads: SSRFPayload[];
  sourceUrls: URLRecord[];
  targetUrls: URLRecord[];
  testCases: TestCase[];
}

const DataVisualization: React.FC<DataVisualizationProps> = ({
  payloads,
  sourceUrls,
  targetUrls,
  testCases,
}) => {
  // 計算統計資料
  const totalPayloads = payloads.length;
  const totalUrls = sourceUrls.length + targetUrls.length;
  const totalTestCases = testCases.length;

  // 計算測試案例狀態分佈
  const testStatusCounts = testCases.reduce((acc, testCase) => {
    acc[testCase.status] = (acc[testCase.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const testStatusLabels = {
    pending: '待執行',
    running: '運行中',
    success: '成功',
    failed: '失敗',
    error: '錯誤',
  };

  // 計算 Payload 分類分佈
  const payloadCategoryCounts = payloads.reduce((acc, payload) => {
    acc[payload.category] = (acc[payload.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const categoryLabels = {
    file_protocol: 'File Protocol',
    http_protocol: 'HTTP Protocol',
    gopher_protocol: 'Gopher Protocol',
    ftp_protocol: 'FTP Protocol',
    ldap_protocol: 'LDAP Protocol',
    dict_protocol: 'Dict Protocol',
    custom: '自定義',
  };

  // 計算成功率
  const successRate = totalTestCases > 0 
    ? ((testStatusCounts.success || 0) / totalTestCases * 100).toFixed(1)
    : '0.0';

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      pending: '#ff9800',
      running: '#2196f3',
      success: '#4caf50',
      failed: '#f44336',
      error: '#9c27b0',
    };
    return colors[status] || '#757575';
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      file_protocol: '#f44336',
      http_protocol: '#2196f3',
      gopher_protocol: '#4caf50',
      ftp_protocol: '#ff9800',
      ldap_protocol: '#9c27b0',
      dict_protocol: '#607d8b',
      custom: '#795548',
    };
    return colors[category] || '#757575';
  };

  return (
    <Box sx={{ display: 'grid', gap: 3 }}>
      {/* 總覽統計 */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            資料總覽
          </Typography>
          <Box sx={{ 
            display: 'grid', 
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
            gap: 3 
          }}>
            <Box sx={{ textAlign: 'center' }}>
              <SecurityIcon sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
              <Typography variant="h4" component="div" sx={{ fontWeight: 'bold' }}>
                {totalPayloads}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Payloads
              </Typography>
            </Box>
            <Box sx={{ textAlign: 'center' }}>
              <LinkIcon sx={{ fontSize: 40, color: 'secondary.main', mb: 1 }} />
              <Typography variant="h4" component="div" sx={{ fontWeight: 'bold' }}>
                {totalUrls}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                URLs
              </Typography>
            </Box>
            <Box sx={{ textAlign: 'center' }}>
              <TestIcon sx={{ fontSize: 40, color: 'success.main', mb: 1 }} />
              <Typography variant="h4" component="div" sx={{ fontWeight: 'bold' }}>
                {totalTestCases}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                測試案例
              </Typography>
            </Box>
            <Box sx={{ textAlign: 'center' }}>
              <TrendingUpIcon sx={{ fontSize: 40, color: 'info.main', mb: 1 }} />
              <Typography variant="h4" component="div" sx={{ fontWeight: 'bold' }}>
                {successRate}%
              </Typography>
              <Typography variant="body2" color="text.secondary">
                成功率
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>

      <Box sx={{ 
        display: 'grid', 
        gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
        gap: 3 
      }}>
        {/* 測試案例狀態分佈 */}
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              測試案例狀態分佈
            </Typography>
            {totalTestCases === 0 ? (
              <Box sx={{ 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                py: 4,
                color: 'text.secondary'
              }}>
                <TestIcon sx={{ fontSize: 48, mb: 2, opacity: 0.5 }} />
                <Typography variant="body2">
                  暫無測試案例
                </Typography>
                <Typography variant="caption">
                  建立測試案例後將顯示狀態分佈
                </Typography>
              </Box>
            ) : (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {Object.entries(testStatusCounts).map(([status, count]) => (
                  <Box key={status}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">
                        {testStatusLabels[status as keyof typeof testStatusLabels] || status}
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        {count as number}
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={((count as number) / totalTestCases) * 100}
                      sx={{
                        height: 8,
                        borderRadius: 4,
                        backgroundColor: 'grey.200',
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: getStatusColor(status),
                        },
                      }}
                    />
                  </Box>
                ))}
              </Box>
            )}
          </CardContent>
        </Card>

        {/* Payload 分類分佈 */}
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Payload 分類分佈
            </Typography>
            {totalPayloads === 0 ? (
              <Box sx={{ 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                py: 4,
                color: 'text.secondary'
              }}>
                <SecurityIcon sx={{ fontSize: 48, mb: 2, opacity: 0.5 }} />
                <Typography variant="body2">
                  暫無 Payloads
                </Typography>
                <Typography variant="caption">
                  新增 Payloads 後將顯示分類分佈
                </Typography>
              </Box>
            ) : (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {Object.entries(payloadCategoryCounts).map(([category, count]) => (
                  <Box key={category}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">
                        {categoryLabels[category as keyof typeof categoryLabels] || category}
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        {count as number}
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={((count as number) / totalPayloads) * 100}
                      sx={{
                        height: 8,
                        borderRadius: 4,
                        backgroundColor: 'grey.200',
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: getCategoryColor(category),
                        },
                      }}
                    />
                  </Box>
                ))}
              </Box>
            )}
          </CardContent>
        </Card>
      </Box>

      {/* 標籤雲 */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            熱門標籤
          </Typography>
          {(() => {
            const tagCounts = payloads
              .flatMap(payload => payload.tags)
              .reduce((acc, tag) => {
                acc[tag] = (acc[tag] || 0) + 1;
                return acc;
              }, {} as Record<string, number>);
            
            const hasTags = Object.keys(tagCounts).length > 0;
            
            return hasTags ? (
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {Object.entries(tagCounts)
                  .sort((a, b) => b[1] - a[1])
                  .slice(0, 20)
                  .map(([tag, count]) => (
                    <Chip
                      key={tag}
                      label={`${tag} (${count})`}
                      size="small"
                      color="primary"
                      variant="outlined"
                    />
                  ))}
              </Box>
            ) : (
              <Box sx={{ 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                py: 4,
                color: 'text.secondary'
              }}>
                <Typography variant="body2">
                  暫無標籤
                </Typography>
                <Typography variant="caption">
                  為 Payloads 添加標籤後將顯示熱門標籤
                </Typography>
              </Box>
            );
          })()}
        </CardContent>
      </Card>
    </Box>
  );
};

export default DataVisualization;
