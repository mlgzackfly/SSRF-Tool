import React from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Box,
  Chip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Alert,
} from '@mui/material';
import {
  Security as SecurityIcon,
  Link as LinkIcon,
  PlaylistPlay as TestIcon,
  Info as InfoIcon,
  Warning as WarningIcon,
  CheckCircle as CheckIcon,
  ExpandMore as ExpandMoreIcon,
  BugReport as BugIcon,
  Public as PublicIcon,
  Storage as StorageIcon,
} from '@mui/icons-material';

const About: React.FC = () => {
  const features = [
    {
      title: 'Payload 管理',
      description: '集中管理各種 SSRF 攻擊 payload，支援多種協議和自定義 payload',
      icon: <SecurityIcon sx={{ fontSize: 40 }} />,
      color: '#1976d2',
    },
    {
      title: 'URL 管理',
      description: '管理 Source URLs 和 Target URLs，追蹤測試目標和來源',
      icon: <LinkIcon sx={{ fontSize: 40 }} />,
      color: '#2e7d32',
    },
    {
      title: '測試案例',
      description: '建立系統化的測試案例，組合 Payloads 和 URLs 進行測試',
      icon: <TestIcon sx={{ fontSize: 40 }} />,
      color: '#9c27b0',
    },
    {
      title: '資料匯出',
      description: '支援 JSON 格式的資料匯入匯出，便於團隊協作',
      icon: <StorageIcon sx={{ fontSize: 40 }} />,
      color: '#ff9800',
    },
  ];

  const protocols = [
    { name: 'File Protocol', example: 'file:///etc/passwd', description: '讀取本地檔案系統' },
    { name: 'HTTP Protocol', example: 'http://internal-server/admin', description: '訪問內部 HTTP 服務' },
    { name: 'Gopher Protocol', example: 'gopher://localhost:25/HELO', description: '利用 Gopher 協議進行攻擊' },
    { name: 'FTP Protocol', example: 'ftp://localhost:21/', description: '通過 FTP 協議訪問內部服務' },
    { name: 'LDAP Protocol', example: 'ldap://localhost:389/', description: '利用 LDAP 協議進行查詢' },
    { name: 'Dict Protocol', example: 'dict://localhost:11211/', description: '通過 Dict 協議訪問服務' },
  ];

  const examples = [
    {
      title: '基本 SSRF 攻擊',
      description: '利用 File Protocol 讀取敏感檔案',
      payload: 'file:///etc/passwd',
      target: 'http://vulnerable-app.com/api/fetch?url=',
      result: '成功讀取系統密碼檔案',
    },
    {
      title: '內部服務掃描',
      description: '掃描內部網路服務',
      payload: 'http://192.168.1.100:8080/admin',
      target: 'http://vulnerable-app.com/proxy?url=',
      result: '發現內部管理介面',
    },
    {
      title: '雲端元數據訪問',
      description: '訪問雲端實例的元數據服務',
      payload: 'http://169.254.169.254/latest/meta-data/',
      target: 'http://vulnerable-app.com/status?check=',
      result: '獲取雲端實例敏感資訊',
    },
  ];

  return (
    <Container maxWidth={false} sx={{ py: 3, px: 2 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          關於 SSRF 管理工具
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          這是一個專為滲透測試工程師和安全研究人員設計的 SSRF (Server-Side Request Forgery) 管理工具。
          它提供了完整的 SSRF 測試流程管理，從 payload 管理到測試案例建立，幫助您更有效地進行安全測試。
        </Typography>
      </Box>

      {/* 功能特色 */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" component="h2" gutterBottom>
            功能特色
          </Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, gap: 3, mt: 2 }}>
            {features.map((feature, index) => (
              <Box key={index} sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                <Box sx={{ color: feature.color, mt: 1 }}>
                  {feature.icon}
                </Box>
                <Box>
                  <Typography variant="h6" gutterBottom>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {feature.description}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </CardContent>
      </Card>

      {/* 什麼是 SSRF */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" component="h2" gutterBottom>
            什麼是 SSRF？
          </Typography>
          <Typography variant="body1" paragraph>
            Server-Side Request Forgery (SSRF) 是一種安全漏洞，攻擊者可以誘使服務器向攻擊者選擇的任意位置發送請求。
            這種攻擊通常用於：
          </Typography>
          <List>
            <ListItem>
              <ListItemIcon>
                <WarningIcon color="warning" />
              </ListItemIcon>
              <ListItemText primary="讀取本地檔案系統" secondary="file:///etc/passwd" />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <WarningIcon color="warning" />
              </ListItemIcon>
              <ListItemText primary="掃描內部網路" secondary="http://192.168.1.1/admin" />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <WarningIcon color="warning" />
              </ListItemIcon>
              <ListItemText primary="訪問雲端元數據" secondary="http://169.254.169.254/" />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <WarningIcon color="warning" />
              </ListItemIcon>
              <ListItemText primary="繞過防火牆限制" secondary="通過內部服務進行攻擊" />
            </ListItem>
          </List>
        </CardContent>
      </Card>

      {/* 支援的協議 */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" component="h2" gutterBottom>
            支援的協議
          </Typography>
          <Typography variant="body1" paragraph>
            本工具支援多種協議的 SSRF payload，每種協議都有其特定的用途和攻擊向量：
          </Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, gap: 2, mt: 2 }}>
            {protocols.map((protocol, index) => (
              <Card key={index} variant="outlined" sx={{ p: 2 }}>
                <Typography variant="h6" gutterBottom>
                  {protocol.name}
                </Typography>
                <Box sx={{ mb: 1 }}>
                  <Chip 
                    label={protocol.example} 
                    size="small" 
                    sx={{ fontFamily: 'monospace', fontSize: '0.75rem' }}
                  />
                </Box>
                <Typography variant="body2" color="text.secondary">
                  {protocol.description}
                </Typography>
              </Card>
            ))}
          </Box>
        </CardContent>
      </Card>

      {/* 使用範例 */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" component="h2" gutterBottom>
            使用範例
          </Typography>
          <Typography variant="body1" paragraph>
            以下是常見的 SSRF 攻擊場景和測試方法：
          </Typography>
          {examples.map((example, index) => (
            <Accordion key={index} sx={{ mb: 2 }}>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography variant="h6">{example.title}</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Box>
                  <Typography variant="body2" color="text.secondary" paragraph>
                    {example.description}
                  </Typography>
                  <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" gutterBottom>
                    Payload:
                  </Typography>
                    <Box sx={{ 
                      p: 2, 
                      bgcolor: 'action.hover', 
                      borderRadius: 1, 
                      fontFamily: 'monospace',
                      fontSize: '0.875rem',
                      border: '1px solid',
                      borderColor: 'divider',
                    }}>
                      {example.payload}
                    </Box>
                  </Box>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      目標 URL:
                    </Typography>
                    <Box sx={{ 
                      p: 2, 
                      bgcolor: 'action.hover', 
                      borderRadius: 1, 
                      fontFamily: 'monospace',
                      fontSize: '0.875rem',
                      border: '1px solid',
                      borderColor: 'divider',
                    }}>
                      {example.target}
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CheckIcon color="success" />
                    <Typography variant="body2">
                      <strong>預期結果:</strong> {example.result}
                    </Typography>
                  </Box>
                </Box>
              </AccordionDetails>
            </Accordion>
          ))}
        </CardContent>
      </Card>

      {/* 使用指南 */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" component="h2" gutterBottom>
            使用指南
          </Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, gap: 3 }}>
            <Box>
              <Typography variant="h6" gutterBottom>
                1. 建立 Payloads
              </Typography>
              <Typography variant="body2" paragraph>
                在 Payloads 頁面中新增各種 SSRF payload，包括不同協議的攻擊向量。
                您可以為每個 payload 添加標籤和描述，便於分類管理。
              </Typography>
            </Box>
            <Box>
              <Typography variant="h6" gutterBottom>
                2. 管理 URLs
              </Typography>
              <Typography variant="body2" paragraph>
                記錄 Source URLs（攻擊來源）和 Target URLs（攻擊目標），
                建立完整的測試環境配置。
              </Typography>
            </Box>
            <Box>
              <Typography variant="h6" gutterBottom>
                3. 建立測試案例
              </Typography>
              <Typography variant="body2" paragraph>
                組合 Payloads 和 URLs 建立系統化的測試案例，
                記錄預期結果和實際測試結果。
              </Typography>
            </Box>
            <Box>
              <Typography variant="h6" gutterBottom>
                4. 匯出報告
              </Typography>
              <Typography variant="body2" paragraph>
                使用報告匯出功能生成詳細的測試報告，
                包含統計資料和測試結果摘要。
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* 安全提醒 */}
      <Alert severity="warning" sx={{ mb: 4 }}>
        <Typography variant="h6" gutterBottom>
          安全提醒
        </Typography>
        <Typography variant="body2" paragraph>
          本工具僅供合法的安全測試和滲透測試使用。請確保：
        </Typography>
        <List dense>
          <ListItem>
            <ListItemIcon>
              <InfoIcon color="warning" />
            </ListItemIcon>
            <ListItemText primary="僅在您擁有或獲得明確授權的系統上進行測試" />
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <InfoIcon color="warning" />
            </ListItemIcon>
            <ListItemText primary="遵守相關法律法規和組織政策" />
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <InfoIcon color="warning" />
            </ListItemIcon>
            <ListItemText primary="妥善保管測試資料，避免敏感資訊洩露" />
          </ListItem>
        </List>
      </Alert>

      {/* 技術支援 */}
      <Card>
        <CardContent>
          <Typography variant="h5" component="h2" gutterBottom>
            技術支援
          </Typography>
          <Typography variant="body1" paragraph>
            如果您在使用過程中遇到問題或有任何建議，歡迎透過以下方式聯繫：
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Chip 
              icon={<BugIcon />} 
              label="回報問題" 
              color="primary" 
              variant="outlined"
            />
            <Chip 
              icon={<InfoIcon />} 
              label="功能建議" 
              color="secondary" 
              variant="outlined"
            />
            <Chip 
              icon={<PublicIcon />} 
              label="GitHub Issues" 
              color="default" 
              variant="outlined"
            />
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
};

export default About;
