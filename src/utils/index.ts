// URL 驗證工具
export const isValidUrl = (urlString: string): boolean => {
  try {
    const url = new URL(urlString);
    return ['http:', 'https:', 'file:', 'gopher:', 'ftp:', 'ldap:', 'dict:'].includes(url.protocol);
  } catch {
    return false;
  }
};

// 格式化日期
export const formatDate = (date: Date | string | number): string => {
  try {
    // 確保日期是有效的
    let dateObj: Date;
    
    if (date instanceof Date) {
      dateObj = date;
    } else if (typeof date === 'string' || typeof date === 'number') {
      dateObj = new Date(date);
    } else {
      dateObj = new Date();
    }
    
    // 檢查日期是否有效
    if (isNaN(dateObj.getTime())) {
      return '無效日期';
    }
    
    return new Intl.DateTimeFormat('zh-TW', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    }).format(dateObj);
  } catch (error) {
    console.error('日期格式化錯誤:', error);
    return '日期錯誤';
  }
};

// 生成隨機 ID
export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// 深拷貝物件
export const deepClone = <T>(obj: T): T => {
  return JSON.parse(JSON.stringify(obj));
};

// 匯出資料為 JSON 檔案
export const downloadJSON = (data: unknown, filename: string): void => {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

// 從檔案匯入 JSON 資料
export const importJSON = (file: File): Promise<unknown> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        resolve(data);
      } catch {
        reject(new Error('無效的 JSON 檔案'));
      }
    };
    reader.onerror = () => reject(new Error('檔案讀取失敗'));
    reader.readAsText(file);
  });
};

// 驗證 SSRF Payload
export const validatePayload = (payload: string): { isValid: boolean; error?: string } => {
  if (!payload.trim()) {
    return { isValid: false, error: 'Payload 不能為空' };
  }
  
  // 檢查是否包含危險的協議
  const dangerousProtocols = ['file://', 'gopher://', 'ftp://', 'ldap://', 'dict://'];
  const hasDangerousProtocol = dangerousProtocols.some(protocol => 
    payload.toLowerCase().includes(protocol)
  );
  
  if (!hasDangerousProtocol && !payload.includes('http')) {
    return { isValid: false, error: 'Payload 應包含有效的協議' };
  }
  
  return { isValid: true };
};

// 分類標籤顏色
export const getCategoryColor = (category: string): string => {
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

// 測試狀態顏色
export const getStatusColor = (status: string): string => {
  const colors: Record<string, string> = {
    pending: '#ff9800',
    running: '#2196f3',
    success: '#4caf50',
    failed: '#f44336',
    error: '#9c27b0',
  };
  return colors[status] || '#757575';
};
