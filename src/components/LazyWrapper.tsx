import React, { Suspense, lazy } from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';

// 懶載入的頁面元件
const Home = lazy(() => import('../pages/Home'));
const Payloads = lazy(() => import('../pages/Payloads'));
const URLs = lazy(() => import('../pages/URLs'));
const TestCases = lazy(() => import('../pages/TestCases'));
const Settings = lazy(() => import('../pages/Settings'));
const About = lazy(() => import('../pages/About'));

// 載入中元件
const LoadingFallback: React.FC<{ message?: string }> = ({ message = '載入中...' }) => (
  <Box
    sx={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '400px',
      gap: 2,
    }}
  >
    <CircularProgress size={40} />
    <Typography variant="body2" color="text.secondary">
      {message}
    </Typography>
  </Box>
);

// 懶載入包裝器
export const LazyHome = () => (
  <Suspense fallback={<LoadingFallback message="載入首頁..." />}>
    <Home />
  </Suspense>
);

export const LazyPayloads = () => (
  <Suspense fallback={<LoadingFallback message="載入 Payloads 頁面..." />}>
    <Payloads />
  </Suspense>
);

export const LazyURLs = () => (
  <Suspense fallback={<LoadingFallback message="載入 URLs 頁面..." />}>
    <URLs />
  </Suspense>
);

export const LazyTestCases = () => (
  <Suspense fallback={<LoadingFallback message="載入測試案例頁面..." />}>
    <TestCases />
  </Suspense>
);

export const LazySettings = () => (
  <Suspense fallback={<LoadingFallback message="載入設定頁面..." />}>
    <Settings />
  </Suspense>
);

export const LazyAbout = () => (
  <Suspense fallback={<LoadingFallback message="載入關於頁面..." />}>
    <About />
  </Suspense>
);
