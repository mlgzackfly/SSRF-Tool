import type { SSRFPayload, URLRecord, TestCase } from '../types';

export interface ReportData {
  payloads: SSRFPayload[];
  sourceUrls: URLRecord[];
  targetUrls: URLRecord[];
  testCases: TestCase[];
  generatedAt: string;
  summary: {
    totalPayloads: number;
    totalUrls: number;
    totalTestCases: number;
    successRate: number;
    statusDistribution: Record<string, number>;
    categoryDistribution: Record<string, number>;
  };
}

export const generateReportData = (
  payloads: SSRFPayload[],
  sourceUrls: URLRecord[],
  targetUrls: URLRecord[],
  testCases: TestCase[]
): ReportData => {
  const totalPayloads = payloads.length;
  const totalUrls = sourceUrls.length + targetUrls.length;
  const totalTestCases = testCases.length;
  
  // 計算測試案例狀態分佈
  const statusDistribution = testCases.reduce((acc, testCase) => {
    acc[testCase.status] = (acc[testCase.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  // 計算 Payload 分類分佈
  const categoryDistribution = payloads.reduce((acc, payload) => {
    acc[payload.category] = (acc[payload.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  // 計算成功率
  const successRate = totalTestCases > 0 
    ? ((statusDistribution.success || 0) / totalTestCases * 100)
    : 0;

  return {
    payloads,
    sourceUrls,
    targetUrls,
    testCases,
    generatedAt: new Date().toISOString(),
    summary: {
      totalPayloads,
      totalUrls,
      totalTestCases,
      successRate: Math.round(successRate * 100) / 100,
      statusDistribution,
      categoryDistribution,
    },
  };
};

export const generateHTMLReport = (data: ReportData): string => {
  const statusLabels = {
    pending: '待執行',
    running: '運行中',
    success: '成功',
    failed: '失敗',
    error: '錯誤',
  };

  const categoryLabels = {
    file_protocol: 'File Protocol',
    http_protocol: 'HTTP Protocol',
    gopher_protocol: 'Gopher Protocol',
    ftp_protocol: 'FTP Protocol',
    ldap_protocol: 'LDAP Protocol',
    dict_protocol: 'Dict Protocol',
    custom: '自定義',
  };

  return `
<!DOCTYPE html>
<html lang="zh-TW">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SSRF 測試報告</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f5f5f5;
        }
        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px;
            border-radius: 10px;
            margin-bottom: 30px;
            text-align: center;
        }
        .header h1 {
            margin: 0;
            font-size: 2.5em;
        }
        .header p {
            margin: 10px 0 0 0;
            opacity: 0.9;
        }
        .summary {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
            margin-bottom: 30px;
        }
        .summary-card {
            background: white;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            text-align: center;
        }
        .summary-card h3 {
            margin: 0 0 10px 0;
            color: #666;
            font-size: 0.9em;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        .summary-card .number {
            font-size: 2.5em;
            font-weight: bold;
            color: #333;
        }
        .section {
            background: white;
            margin-bottom: 30px;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            overflow: hidden;
        }
        .section-header {
            background: #f8f9fa;
            padding: 20px;
            border-bottom: 1px solid #e9ecef;
        }
        .section-header h2 {
            margin: 0;
            color: #333;
        }
        .section-content {
            padding: 20px;
        }
        .table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 15px;
        }
        .table th,
        .table td {
            padding: 12px;
            text-align: left;
            border-bottom: 1px solid #e9ecef;
        }
        .table th {
            background-color: #f8f9fa;
            font-weight: 600;
            color: #555;
        }
        .table tr:hover {
            background-color: #f8f9fa;
        }
        .status-badge {
            padding: 4px 8px;
            border-radius: 4px;
            font-size: 0.8em;
            font-weight: 500;
        }
        .status-pending { background-color: #fff3cd; color: #856404; }
        .status-running { background-color: #cce5ff; color: #004085; }
        .status-success { background-color: #d4edda; color: #155724; }
        .status-failed { background-color: #f8d7da; color: #721c24; }
        .status-error { background-color: #f5c6cb; color: #721c24; }
        .category-badge {
            padding: 4px 8px;
            border-radius: 4px;
            font-size: 0.8em;
            font-weight: 500;
            background-color: #e9ecef;
            color: #495057;
        }
        .footer {
            text-align: center;
            margin-top: 40px;
            padding: 20px;
            color: #666;
            border-top: 1px solid #e9ecef;
        }
        .chart-container {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 20px;
            margin-top: 20px;
        }
        .chart {
            background: #f8f9fa;
            padding: 20px;
            border-radius: 8px;
        }
        .chart h4 {
            margin: 0 0 15px 0;
            color: #333;
        }
        .progress-bar {
            background-color: #e9ecef;
            border-radius: 4px;
            height: 20px;
            margin: 5px 0;
            overflow: hidden;
        }
        .progress-fill {
            height: 100%;
            border-radius: 4px;
            transition: width 0.3s ease;
        }
        .progress-success { background-color: #28a745; }
        .progress-warning { background-color: #ffc107; }
        .progress-danger { background-color: #dc3545; }
        .progress-info { background-color: #17a2b8; }
        .progress-secondary { background-color: #6c757d; }
    </style>
</head>
<body>
    <div class="header">
        <h1>SSRF 測試報告</h1>
        <p>生成時間: ${new Date(data.generatedAt).toLocaleString('zh-TW')}</p>
    </div>

    <div class="summary">
        <div class="summary-card">
            <h3>Payloads</h3>
            <div class="number">${data.summary.totalPayloads}</div>
        </div>
        <div class="summary-card">
            <h3>URLs</h3>
            <div class="number">${data.summary.totalUrls}</div>
        </div>
        <div class="summary-card">
            <h3>測試案例</h3>
            <div class="number">${data.summary.totalTestCases}</div>
        </div>
        <div class="summary-card">
            <h3>成功率</h3>
            <div class="number">${data.summary.successRate}%</div>
        </div>
    </div>

    <div class="section">
        <div class="section-header">
            <h2>測試案例狀態分佈</h2>
        </div>
        <div class="section-content">
            <div class="chart-container">
                <div class="chart">
                    <h4>狀態統計</h4>
                    ${Object.entries(data.summary.statusDistribution).map(([status, count]) => `
                        <div style="margin: 10px 0;">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                                <span>${statusLabels[status as keyof typeof statusLabels] || status}</span>
                                <span><strong>${count}</strong></span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-fill progress-${status === 'success' ? 'success' : status === 'failed' ? 'danger' : status === 'error' ? 'danger' : 'info'}" 
                                     style="width: ${(count / data.summary.totalTestCases) * 100}%"></div>
                            </div>
                        </div>
                    `).join('')}
                </div>
                <div class="chart">
                    <h4>Payload 分類分佈</h4>
                    ${Object.entries(data.summary.categoryDistribution).map(([category, count]) => `
                        <div style="margin: 10px 0;">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                                <span>${categoryLabels[category as keyof typeof categoryLabels] || category}</span>
                                <span><strong>${count}</strong></span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-fill progress-secondary" 
                                     style="width: ${(count / data.summary.totalPayloads) * 100}%"></div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    </div>

    <div class="section">
        <div class="section-header">
            <h2>Payloads 詳情</h2>
        </div>
        <div class="section-content">
            <table class="table">
                <thead>
                    <tr>
                        <th>名稱</th>
                        <th>分類</th>
                        <th>Payload</th>
                        <th>標籤</th>
                        <th>建立時間</th>
                    </tr>
                </thead>
                <tbody>
                    ${data.payloads.map(payload => `
                        <tr>
                            <td><strong>${payload.name}</strong></td>
                            <td><span class="category-badge">${categoryLabels[payload.category as keyof typeof categoryLabels] || payload.category}</span></td>
                            <td><code>${payload.payload}</code></td>
                            <td>${payload.tags.map(tag => `<span class="category-badge">${tag}</span>`).join(' ')}</td>
                            <td>${new Date(payload.createdAt).toLocaleString('zh-TW')}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    </div>

    <div class="section">
        <div class="section-header">
            <h2>URLs 詳情</h2>
        </div>
        <div class="section-content">
            <h3>Source URLs</h3>
            <table class="table">
                <thead>
                    <tr>
                        <th>URL</th>
                        <th>描述</th>
                        <th>狀態</th>
                        <th>建立時間</th>
                    </tr>
                </thead>
                <tbody>
                    ${data.sourceUrls.map(url => `
                        <tr>
                            <td><code>${url.url}</code></td>
                            <td>${url.description || '-'}</td>
                            <td><span class="status-badge status-${url.isActive ? 'success' : 'warning'}">${url.isActive ? '啟用' : '停用'}</span></td>
                            <td>${new Date(url.createdAt).toLocaleString('zh-TW')}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>

            <h3>Target URLs</h3>
            <table class="table">
                <thead>
                    <tr>
                        <th>URL</th>
                        <th>描述</th>
                        <th>狀態</th>
                        <th>建立時間</th>
                    </tr>
                </thead>
                <tbody>
                    ${data.targetUrls.map(url => `
                        <tr>
                            <td><code>${url.url}</code></td>
                            <td>${url.description || '-'}</td>
                            <td><span class="status-badge status-${url.isActive ? 'success' : 'warning'}">${url.isActive ? '啟用' : '停用'}</span></td>
                            <td>${new Date(url.createdAt).toLocaleString('zh-TW')}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    </div>

    <div class="section">
        <div class="section-header">
            <h2>測試案例詳情</h2>
        </div>
        <div class="section-content">
            <table class="table">
                <thead>
                    <tr>
                        <th>名稱</th>
                        <th>Payload</th>
                        <th>Source URL</th>
                        <th>Target URL</th>
                        <th>狀態</th>
                        <th>結果</th>
                        <th>建立時間</th>
                    </tr>
                </thead>
                <tbody>
                    ${data.testCases.map(testCase => {
                        const payload = data.payloads.find(p => p.id === testCase.payloadId);
                        const sourceUrl = data.sourceUrls.find(u => u.url === testCase.sourceUrl);
                        const targetUrl = data.targetUrls.find(u => u.url === testCase.targetUrl);
                        return `
                            <tr>
                                <td><strong>${testCase.name}</strong></td>
                                <td>${payload ? payload.name : 'Unknown'}</td>
                                <td><code>${sourceUrl ? sourceUrl.url : 'Unknown'}</code></td>
                                <td><code>${targetUrl ? targetUrl.url : 'Unknown'}</code></td>
                                <td><span class="status-badge status-${testCase.status}">${statusLabels[testCase.status as keyof typeof statusLabels] || testCase.status}</span></td>
                                <td>${testCase.actualResult || '-'}</td>
                                <td>${new Date(testCase.createdAt).toLocaleString('zh-TW')}</td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        </div>
    </div>

    <div class="footer">
        <p>此報告由 SSRF 管理工具自動生成</p>
        <p>生成時間: ${new Date(data.generatedAt).toLocaleString('zh-TW')}</p>
    </div>
</body>
</html>
  `;
};

export const downloadHTMLReport = (data: ReportData, filename?: string) => {
  const html = generateHTMLReport(data);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = filename || `ssrf-report-${new Date().toISOString().split('T')[0]}.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const generateCSVReport = (data: ReportData): string => {
  const csvRows: string[] = [];
  
  // 測試案例 CSV
  csvRows.push('測試案例報告');
  csvRows.push('名稱,Payload,Source URL,Target URL,狀態,結果,建立時間');
  
  data.testCases.forEach(testCase => {
    const payload = data.payloads.find(p => p.id === testCase.payloadId);
    const sourceUrl = data.sourceUrls.find(u => u.url === testCase.sourceUrl);
    const targetUrl = data.targetUrls.find(u => u.url === testCase.targetUrl);
    
    csvRows.push([
      testCase.name,
      payload ? payload.name : 'Unknown',
      sourceUrl ? sourceUrl.url : 'Unknown',
      targetUrl ? targetUrl.url : 'Unknown',
      testCase.status,
      testCase.actualResult || '',
      new Date(testCase.createdAt).toLocaleString('zh-TW')
    ].map(field => `"${field}"`).join(','));
  });
  
  csvRows.push(''); // 空行
  
  // Payloads CSV
  csvRows.push('Payloads 報告');
  csvRows.push('名稱,分類,Payload,標籤,建立時間');
  
  data.payloads.forEach(payload => {
    csvRows.push([
      payload.name,
      payload.category,
      payload.payload,
      payload.tags.join(';'),
      new Date(payload.createdAt).toLocaleString('zh-TW')
    ].map(field => `"${field}"`).join(','));
  });
  
  return csvRows.join('\n');
};

export const downloadCSVReport = (data: ReportData, filename?: string) => {
  const csv = generateCSVReport(data);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = filename || `ssrf-report-${new Date().toISOString().split('T')[0]}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
