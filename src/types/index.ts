// SSRF Payload 型別定義
export interface SSRFPayload {
  id: string;
  name: string;
  description: string;
  payload: string;
  category: PayloadCategory;
  tags: string[];
  successRate?: number;
  createdAt: Date;
  updatedAt: Date;
}

// Payload 分類
export type PayloadCategory = 
  | 'file_protocol'
  | 'http_protocol'
  | 'gopher_protocol'
  | 'ftp_protocol'
  | 'ldap_protocol'
  | 'dict_protocol'
  | 'custom';

// URL 管理型別
export interface URLRecord {
  id: string;
  url: string;
  type: URLType;
  description?: string;
  isActive: boolean;
  lastTested?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export type URLType = 'source' | 'target';

// 測試案例型別
export interface TestCase {
  id: string;
  name: string;
  description: string;
  sourceUrl: string;
  targetUrl: string;
  payloadId: string;
  expectedResult: string;
  actualResult?: string;
  status: TestStatus;
  createdAt: Date;
  updatedAt: Date;
}

export type TestStatus = 'pending' | 'running' | 'success' | 'failed' | 'error';

// 應用程式狀態型別
export interface AppState {
  payloads: SSRFPayload[];
  sourceUrls: URLRecord[];
  targetUrls: URLRecord[];
  testCases: TestCase[];
  selectedPayload?: SSRFPayload;
  selectedTestCase?: TestCase;
}

// 表單型別
export interface PayloadFormData {
  name: string;
  description: string;
  payload: string;
  category: PayloadCategory;
  tags: string[];
}

export interface URLFormData {
  url: string;
  type: URLType;
  description: string;
}

export interface TestCaseFormData {
  name: string;
  description: string;
  sourceUrl: string;
  targetUrl: string;
  payloadId: string;
  expectedResult: string;
}
