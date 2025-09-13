import React, { useEffect } from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  Box,
  Chip,
  Alert,
} from '@mui/material';
import {
  Security as SecurityIcon,
  Link as LinkIcon,
  PlaylistPlay as TestIcon,
  Warning as WarningIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import useStore from '../store/useStore';
import { defaultPayloads } from '../data/defaultPayloads';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const { payloads, sourceUrls, targetUrls, testCases, addPayload } = useStore();

  // 初始化預設資料
  useEffect(() => {
    if (payloads.length === 0) {
      defaultPayloads.forEach((payload) => {
        addPayload(payload);
      });
    }
  }, [payloads.length, addPayload]);

  const stats = [
    {
      title: 'Payloads',
      count: payloads.length,
      icon: <SecurityIcon sx={{ fontSize: 40 }} />,
      color: '#1976d2',
      path: '/payloads',
    },
    {
      title: 'Source URLs',
      count: sourceUrls.length,
      icon: <LinkIcon sx={{ fontSize: 40 }} />,
      color: '#2e7d32',
      path: '/urls',
    },
    {
      title: 'Target URLs',
      count: targetUrls.length,
      icon: <LinkIcon sx={{ fontSize: 40 }} />,
      color: '#ed6c02',
      path: '/urls',
    },
    {
      title: '測試案例',
      count: testCases.length,
      icon: <TestIcon sx={{ fontSize: 40 }} />,
      color: '#9c27b0',
      path: '/test-cases',
    },
  ];

  return (
    <Container maxWidth={false} sx={{ py: 3, px: 2 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          歡迎使用 SSRF 管理工具
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          這是一個專為滲透測試工程師設計的 SSRF (Server-Side Request Forgery) 管理工具。
          您可以管理 SSRF payloads、URLs 和測試案例，提高滲透測試的效率。
        </Typography>
        
        <Alert severity="warning" sx={{ mb: 3 }} icon={<WarningIcon />}>
          <Typography variant="body2">
            <strong>重要提醒：</strong>此工具僅供合法的資安測試使用。使用者需確保擁有適當的授權，
            所有操作應符合相關法律法規。請勿將此工具用於未經授權的攻擊活動。
          </Typography>
        </Alert>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(4, 1fr)',
          },
          gap: 2,
          mb: 4,
        }}
      >
        {stats.map((stat) => (
          <Card
            key={stat.title}
            sx={{
              height: '100%',
              minHeight: 160,
              display: 'flex',
              flexDirection: 'column',
              transition: 'transform 0.2s',
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: 3,
              },
            }}
          >
            <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
              <Box sx={{ color: stat.color, mb: 2 }}>
                {stat.icon}
              </Box>
              <Typography variant="h4" component="div" sx={{ fontWeight: 'bold' }}>
                {stat.count}
              </Typography>
              <Typography variant="h6" color="text.secondary">
                {stat.title}
              </Typography>
            </CardContent>
            <CardActions sx={{ justifyContent: 'center', pb: 2 }}>
              <Button
                size="small"
                onClick={() => navigate(stat.path)}
                sx={{ color: stat.color }}
              >
                查看詳情
              </Button>
            </CardActions>
          </Card>
        ))}
      </Box>

      <Box sx={{ mt: 4 }}>
        <Typography variant="h5" gutterBottom>
          快速開始
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(3, 1fr)',
            },
            gap: 2,
          }}
        >
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <Typography variant="h6" gutterBottom>
                1. 管理 Payloads
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph sx={{ flexGrow: 1 }}>
                建立和管理各種 SSRF 攻擊 payload，包括檔案協定、HTTP 協定等。
              </Typography>
              <Chip label={`${payloads.length} 個 Payloads`} color="primary" size="small" />
            </CardContent>
          </Card>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <Typography variant="h6" gutterBottom>
                2. 管理 URLs
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph sx={{ flexGrow: 1 }}>
                記錄和管理 Source URLs 和 Target URLs，追蹤測試目標。
              </Typography>
              <Chip 
                label={`${sourceUrls.length + targetUrls.length} 個 URLs`} 
                color="secondary" 
                size="small" 
              />
            </CardContent>
          </Card>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <Typography variant="h6" gutterBottom>
                3. 建立測試案例
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph sx={{ flexGrow: 1 }}>
                建立測試案例，組合 Payloads 和 URLs 進行系統化測試。
              </Typography>
              <Chip label={`${testCases.length} 個測試案例`} color="success" size="small" />
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Container>
  );
};

export default Home;
