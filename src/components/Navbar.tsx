import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Tooltip,
  Menu,
  MenuItem,
} from '@mui/material';
import {
  Home as HomeIcon,
  Security as SecurityIcon,
  Link as LinkIcon,
  PlaylistPlay as TestIcon,
  Settings as SettingsIcon,
  Info as AboutIcon,
  Brightness4 as DarkModeIcon,
  Brightness7 as LightModeIcon,
  Computer as SystemIcon,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { mode, setTheme } = useTheme();
  const [themeMenuAnchor, setThemeMenuAnchor] = React.useState<null | HTMLElement>(null);

  const menuItems = [
    { label: '首頁', path: '/', icon: <HomeIcon /> },
    { label: 'Payloads', path: '/payloads', icon: <SecurityIcon /> },
    { label: 'URLs', path: '/urls', icon: <LinkIcon /> },
    { label: '測試案例', path: '/test-cases', icon: <TestIcon /> },
    { label: '設定', path: '/settings', icon: <SettingsIcon /> },
    { label: '關於', path: '/about', icon: <AboutIcon /> },
  ];

  const handleThemeMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setThemeMenuAnchor(event.currentTarget);
  };

  const handleThemeMenuClose = () => {
    setThemeMenuAnchor(null);
  };

  const handleThemeChange = React.useCallback((newMode: 'light' | 'dark' | 'system') => {
    console.log('Changing theme to:', newMode);
    setTheme(newMode);
    handleThemeMenuClose();
  }, [setTheme]);

  const getThemeIcon = () => {
    switch (mode) {
      case 'light':
        return <LightModeIcon />;
      case 'dark':
        return <DarkModeIcon />;
      case 'system':
        return <SystemIcon />;
      default:
        return <SystemIcon />;
    }
  };

  return (
    <AppBar position="static" elevation={2}>
      <Toolbar>
        <Typography
          variant="h6"
          component="div"
          sx={{ flexGrow: 1, fontWeight: 'bold' }}
        >
          SSRF 管理工具
        </Typography>
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          {menuItems.map((item) => (
            <Button
              key={item.path}
              color="inherit"
              startIcon={item.icon}
              onClick={() => navigate(item.path)}
              sx={{
                color: 'inherit',
                backgroundColor: location.pathname === item.path ? 'rgba(0,0,0,0.1)' : 'transparent',
                '&:hover': {
                  backgroundColor: 'rgba(0,0,0,0.05)',
                },
              }}
            >
              {item.label}
            </Button>
          ))}
          
          <Box sx={{ ml: 2 }}>
            <Tooltip title="切換主題">
              <IconButton
                color="inherit"
                onClick={handleThemeMenuOpen}
                sx={{
                  backgroundColor: 'rgba(0,0,0,0.05)',
                  '&:hover': {
                    backgroundColor: 'rgba(0,0,0,0.1)',
                  },
                }}
              >
                {getThemeIcon()}
              </IconButton>
            </Tooltip>
            <Menu
              anchorEl={themeMenuAnchor}
              open={Boolean(themeMenuAnchor)}
              onClose={handleThemeMenuClose}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
              }}
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
            >
              <MenuItem onClick={() => handleThemeChange('light')}>
                <LightModeIcon sx={{ mr: 1 }} />
                淺色模式
              </MenuItem>
              <MenuItem onClick={() => handleThemeChange('dark')}>
                <DarkModeIcon sx={{ mr: 1 }} />
                深色模式
              </MenuItem>
              <MenuItem onClick={() => handleThemeChange('system')}>
                <SystemIcon sx={{ mr: 1 }} />
                跟隨系統
              </MenuItem>
            </Menu>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
