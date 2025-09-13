import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Box } from '@mui/material';
import Navbar from './components/Navbar';
import { 
  LazyHome, 
  LazyPayloads, 
  LazyURLs, 
  LazyTestCases, 
  LazySettings,
  LazyAbout
} from './components/LazyWrapper';
import { useTheme } from './hooks/useTheme';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';

// 建立 Material-UI 主題
const createAppTheme = (isDark: boolean) => {
  console.log('Creating theme with isDark:', isDark);
  return createTheme({
  palette: {
    mode: isDark ? 'dark' : 'light',
    primary: {
      main: isDark ? '#64b5f6' : '#1976d2',
      light: isDark ? '#90caf9' : '#42a5f5',
      dark: isDark ? '#1976d2' : '#1565c0',
      contrastText: isDark ? '#000000' : '#ffffff',
    },
    secondary: {
      main: isDark ? '#f06292' : '#dc004e',
      light: isDark ? '#f48fb1' : '#ff5983',
      dark: isDark ? '#c2185b' : '#9a0036',
      contrastText: isDark ? '#000000' : '#ffffff',
    },
    background: {
      default: isDark ? '#0d1117' : '#f8fafc',
      paper: isDark ? '#161b22' : '#ffffff',
    },
    text: {
      primary: isDark ? '#f0f6fc' : '#0d1117',
      secondary: isDark ? '#8b949e' : '#656d76',
    },
    divider: isDark ? '#30363d' : '#d0d7de',
    action: {
      hover: isDark ? '#21262d' : '#f6f8fa',
      selected: isDark ? '#1f6feb' : '#0969da',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: isDark ? '#161b22' : '#ffffff',
          border: isDark ? '1px solid #30363d' : '1px solid #d0d7de',
          color: isDark ? '#f0f6fc' : '#0d1117',
          '&:hover': {
            boxShadow: isDark ? '0 4px 12px rgba(0, 0, 0, 0.3)' : '0 4px 12px rgba(0, 0, 0, 0.1)',
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: isDark ? '#161b22' : '#ffffff',
          borderBottom: isDark ? '1px solid #30363d' : '1px solid #d0d7de',
          boxShadow: isDark ? '0 1px 3px rgba(0, 0, 0, 0.3)' : '0 1px 3px rgba(0, 0, 0, 0.1)',
          '& .MuiToolbar-root': {
            color: isDark ? '#f0f6fc' : '#0d1117',
          },
        },
      },
    },
    MuiTypography: {
      styleOverrides: {
        root: {
          color: isDark ? '#f0f6fc' : '#0d1117',
        },
        body1: {
          color: isDark ? '#e6edf3' : '#0d1117',
        },
        body2: {
          color: isDark ? '#8b949e' : '#656d76',
        },
        caption: {
          color: isDark ? '#7d8590' : '#656d76',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '6px',
          textTransform: 'none',
          fontWeight: 500,
        },
        contained: {
          boxShadow: 'none',
          '&:hover': {
            boxShadow: isDark ? '0 2px 8px rgba(100, 181, 246, 0.3)' : '0 2px 8px rgba(25, 118, 210, 0.3)',
          },
        },
        text: {
          color: isDark ? '#f0f6fc' : '#1976d2',
          '&:hover': {
            backgroundColor: isDark ? '#21262d' : '#f6f8fa',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: '6px',
          fontWeight: 500,
        },
        filled: {
          color: isDark ? '#f0f6fc' : '#ffffff',
        },
        outlined: {
          borderColor: isDark ? '#30363d' : '#d0d7de',
          color: isDark ? '#f0f6fc' : '#0d1117',
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          color: isDark ? '#f0f6fc' : '#0d1117',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: isDark ? '#161b22' : '#ffffff',
          color: isDark ? '#f0f6fc' : '#0d1117',
          border: isDark ? '1px solid #30363d' : '1px solid #d0d7de',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: '6px',
            '& fieldset': {
              borderColor: isDark ? '#30363d' : '#d0d7de',
            },
            '&:hover fieldset': {
              borderColor: isDark ? '#8b949e' : '#656d76',
            },
            '&.Mui-focused fieldset': {
              borderColor: isDark ? '#64b5f6' : '#1976d2',
            },
          },
        },
      },
    },
    MuiCardContent: {
      styleOverrides: {
        root: {
          '&:last-child': {
            paddingBottom: '16px',
          },
        },
      },
    },
  },
  });
};

// 內部組件，在 Router 上下文中使用 useKeyboardShortcuts
function AppContent() {
  useKeyboardShortcuts();
  
  return (
    <Box sx={{ 
      display: 'flex', 
      flexDirection: 'column', 
      minHeight: '100vh',
      width: '100%',
      maxWidth: '100%'
    }}>
      <Navbar />
      <Box component="main" sx={{ 
        flexGrow: 1,
        width: '100%',
        maxWidth: '100%'
      }}>
        <Routes>
          <Route path="/" element={<LazyHome />} />
          <Route path="/payloads" element={<LazyPayloads />} />
          <Route path="/urls" element={<LazyURLs />} />
          <Route path="/test-cases" element={<LazyTestCases />} />
          <Route path="/settings" element={<LazySettings />} />
          <Route path="/about" element={<LazyAbout />} />
          <Route path="*" element={<LazyHome />} />
        </Routes>
      </Box>
    </Box>
  );
}

function App() {
  const { isDark, mode } = useTheme();
  const [appKey, setAppKey] = React.useState(0);
  
  // 當主題改變時，強制重新渲染整個應用
  React.useEffect(() => {
    console.log('Theme changed - isDark:', isDark, 'mode:', mode);
    setAppKey(prev => prev + 1);
  }, [isDark, mode]);
  
  // 創建主題
  const theme = React.useMemo(() => {
    console.log('Creating theme with isDark:', isDark, 'mode:', mode, 'appKey:', appKey);
    return createAppTheme(isDark);
  }, [isDark, mode, appKey]);

  return (
    <ThemeProvider theme={theme} key={`app-${appKey}`}>
      <CssBaseline />
      <Router basename="/ssrf-management-tool">
        <AppContent />
      </Router>
    </ThemeProvider>
  );
}

export default App;