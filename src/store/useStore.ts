import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AppState, SSRFPayload, URLRecord, TestCase } from '../types';

interface StoreActions {
  // Payload 管理
  addPayload: (payload: Omit<SSRFPayload, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updatePayload: (id: string, payload: Partial<SSRFPayload>) => void;
  deletePayload: (id: string) => void;
  getPayload: (id: string) => SSRFPayload | undefined;
  
  // URL 管理
  addUrl: (url: Omit<URLRecord, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateUrl: (id: string, url: Partial<URLRecord>) => void;
  deleteUrl: (id: string) => void;
  getUrl: (id: string) => URLRecord | undefined;
  
  // 測試案例管理
  addTestCase: (testCase: Omit<TestCase, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTestCase: (id: string, testCase: Partial<TestCase>) => void;
  deleteTestCase: (id: string) => void;
  getTestCase: (id: string) => TestCase | undefined;
  
  // 選擇狀態
  setSelectedPayload: (payload: SSRFPayload | undefined) => void;
  setSelectedTestCase: (testCase: TestCase | undefined) => void;
  
  // 資料匯入/匯出
  exportData: () => AppState;
  importData: (data: AppState) => void;
  clearAllData: () => void;
}

const generateId = () => Date.now().toString(36) + Math.random().toString(36).substr(2);

const useStore = create<AppState & StoreActions>()(
  persist(
    (set, get) => ({
      // 初始狀態
      payloads: [],
      sourceUrls: [],
      targetUrls: [],
      testCases: [],
      selectedPayload: undefined,
      selectedTestCase: undefined,

      // Payload 管理
      addPayload: (payloadData) => {
        const newPayload: SSRFPayload = {
          ...payloadData,
          id: generateId(),
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        set((state) => ({
          payloads: [...state.payloads, newPayload],
        }));
      },

      updatePayload: (id, payloadData) => {
        set((state) => ({
          payloads: state.payloads.map((payload) =>
            payload.id === id
              ? { ...payload, ...payloadData, updatedAt: new Date() }
              : payload
          ),
        }));
      },

      deletePayload: (id) => {
        set((state) => ({
          payloads: state.payloads.filter((payload) => payload.id !== id),
        }));
      },

      getPayload: (id) => {
        return get().payloads.find((payload) => payload.id === id);
      },

      // URL 管理
      addUrl: (urlData) => {
        const newUrl: URLRecord = {
          ...urlData,
          id: generateId(),
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        set((state) => ({
          [urlData.type === 'source' ? 'sourceUrls' : 'targetUrls']: [
            ...state[urlData.type === 'source' ? 'sourceUrls' : 'targetUrls'],
            newUrl,
          ],
        }));
      },

      updateUrl: (id, urlData) => {
        set((state) => {
          const sourceUrls = state.sourceUrls.map((url) =>
            url.id === id ? { ...url, ...urlData, updatedAt: new Date() } : url
          );
          const targetUrls = state.targetUrls.map((url) =>
            url.id === id ? { ...url, ...urlData, updatedAt: new Date() } : url
          );
          return { sourceUrls, targetUrls };
        });
      },

      deleteUrl: (id) => {
        set((state) => ({
          sourceUrls: state.sourceUrls.filter((url) => url.id !== id),
          targetUrls: state.targetUrls.filter((url) => url.id !== id),
        }));
      },

      getUrl: (id) => {
        const state = get();
        return [...state.sourceUrls, ...state.targetUrls].find((url) => url.id === id);
      },

      // 測試案例管理
      addTestCase: (testCaseData) => {
        const newTestCase: TestCase = {
          ...testCaseData,
          id: generateId(),
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        set((state) => ({
          testCases: [...state.testCases, newTestCase],
        }));
      },

      updateTestCase: (id, testCaseData) => {
        set((state) => ({
          testCases: state.testCases.map((testCase) =>
            testCase.id === id
              ? { ...testCase, ...testCaseData, updatedAt: new Date() }
              : testCase
          ),
        }));
      },

      deleteTestCase: (id) => {
        set((state) => ({
          testCases: state.testCases.filter((testCase) => testCase.id !== id),
        }));
      },

      getTestCase: (id) => {
        return get().testCases.find((testCase) => testCase.id === id);
      },

      // 選擇狀態
      setSelectedPayload: (payload) => {
        set({ selectedPayload: payload });
      },

      setSelectedTestCase: (testCase) => {
        set({ selectedTestCase: testCase });
      },

      // 資料匯入/匯出
      exportData: () => {
        const state = get();
        return {
          payloads: state.payloads,
          sourceUrls: state.sourceUrls,
          targetUrls: state.targetUrls,
          testCases: state.testCases,
        };
      },

      importData: (data) => {
        set({
          payloads: data.payloads || [],
          sourceUrls: data.sourceUrls || [],
          targetUrls: data.targetUrls || [],
          testCases: data.testCases || [],
        });
      },

      clearAllData: () => {
        set({
          payloads: [],
          sourceUrls: [],
          targetUrls: [],
          testCases: [],
          selectedPayload: undefined,
          selectedTestCase: undefined,
        });
      },
    }),
    {
      name: 'ssrf-management-storage',
      partialize: (state) => ({
        payloads: state.payloads,
        sourceUrls: state.sourceUrls,
        targetUrls: state.targetUrls,
        testCases: state.testCases,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          // 將字符串日期轉換回 Date 物件
          state.payloads = state.payloads.map(payload => ({
            ...payload,
            createdAt: new Date(payload.createdAt),
            updatedAt: new Date(payload.updatedAt),
          }));
          
          state.sourceUrls = state.sourceUrls.map(url => ({
            ...url,
            createdAt: new Date(url.createdAt),
            updatedAt: new Date(url.updatedAt),
          }));
          
          state.targetUrls = state.targetUrls.map(url => ({
            ...url,
            createdAt: new Date(url.createdAt),
            updatedAt: new Date(url.updatedAt),
          }));
          
          state.testCases = state.testCases.map(testCase => ({
            ...testCase,
            createdAt: new Date(testCase.createdAt),
            updatedAt: new Date(testCase.updatedAt),
          }));
        }
      },
    }
  )
);

export default useStore;
