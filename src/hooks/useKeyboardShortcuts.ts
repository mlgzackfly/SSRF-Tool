import { useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from './useTheme';

export const useKeyboardShortcuts = () => {
  const navigate = useNavigate();
  const { toggleTheme } = useTheme();

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    // 檢查是否在輸入框中
    const target = event.target as HTMLElement;
    if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.contentEditable === 'true') {
      return;
    }

    // Ctrl/Cmd + 數字鍵導航
    if ((event.ctrlKey || event.metaKey) && event.key >= '1' && event.key <= '6') {
      event.preventDefault();
      const routes = ['/', '/payloads', '/urls', '/test-cases', '/settings', '/about'];
      const index = parseInt(event.key) - 1;
      if (routes[index]) {
        navigate(routes[index]);
      }
    }

    // Ctrl/Cmd + T 切換主題
    if ((event.ctrlKey || event.metaKey) && event.key === 't') {
      event.preventDefault();
      toggleTheme();
    }

    // Ctrl/Cmd + N 新增項目（根據當前頁面）
    if ((event.ctrlKey || event.metaKey) && event.key === 'n') {
      event.preventDefault();
      const currentPath = window.location.pathname;
      if (currentPath === '/payloads' || currentPath === '/urls' || currentPath === '/test-cases') {
        // 觸發新增按鈕點擊
        const addButton = document.querySelector('[aria-label="add"]') as HTMLButtonElement;
        if (addButton) {
          addButton.click();
        }
      }
    }

    // Ctrl/Cmd + F 聚焦搜尋框
    if ((event.ctrlKey || event.metaKey) && event.key === 'f') {
      event.preventDefault();
      const searchInput = document.querySelector('input[type="text"]') as HTMLInputElement;
      if (searchInput) {
        searchInput.focus();
      }
    }

    // Escape 關閉對話框
    if (event.key === 'Escape') {
      const dialog = document.querySelector('[role="dialog"]');
      if (dialog) {
        const closeButton = dialog.querySelector('button[aria-label="close"], button:contains("取消")') as HTMLButtonElement;
        if (closeButton) {
          closeButton.click();
        }
      }
    }
  }, [navigate, toggleTheme]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);
};
