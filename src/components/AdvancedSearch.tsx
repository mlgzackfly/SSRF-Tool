import React, { useState } from 'react';
import {
  Card,
  CardContent,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Box,
  Button,
  IconButton,
  Collapse,
  Typography,
  Divider,
} from '@mui/material';
import {
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  Clear as ClearIcon,
  Search as SearchIcon,
} from '@mui/icons-material';

interface SearchFilter {
  field: string;
  operator: 'contains' | 'equals' | 'startsWith' | 'endsWith' | 'regex';
  value: string;
}

interface AdvancedSearchProps {
  onSearch: (filters: SearchFilter[]) => void;
  onClear: () => void;
  searchFields: { value: string; label: string }[];
  placeholder?: string;
}

const AdvancedSearch: React.FC<AdvancedSearchProps> = ({
  onSearch,
  onClear,
  searchFields,
  placeholder = '進階搜尋',
}) => {
  const [expanded, setExpanded] = useState(false);
  const [filters, setFilters] = useState<SearchFilter[]>([]);
  const [quickSearch, setQuickSearch] = useState('');

  const operators = [
    { value: 'contains', label: '包含' },
    { value: 'equals', label: '等於' },
    { value: 'startsWith', label: '開始於' },
    { value: 'endsWith', label: '結束於' },
    { value: 'regex', label: '正則表達式' },
  ];

  const addFilter = () => {
    setFilters([...filters, { field: searchFields[0]?.value || '', operator: 'contains', value: '' }]);
  };

  const updateFilter = (index: number, field: keyof SearchFilter, value: string) => {
    const newFilters = [...filters];
    newFilters[index] = { ...newFilters[index], [field]: value };
    setFilters(newFilters);
  };

  const removeFilter = (index: number) => {
    setFilters(filters.filter((_, i) => i !== index));
  };

  const handleSearch = () => {
    if (quickSearch.trim()) {
      // 快速搜尋：在所有欄位中搜尋
      const quickFilters = searchFields.map(field => ({
        field: field.value,
        operator: 'contains' as const,
        value: quickSearch.trim(),
      }));
      onSearch(quickFilters);
    } else {
      // 進階搜尋：使用設定的篩選條件
      const validFilters = filters.filter(f => f.field && f.value.trim());
      onSearch(validFilters);
    }
  };

  const handleClear = () => {
    setFilters([]);
    setQuickSearch('');
    onClear();
  };

  const handleKeyPress = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <Card sx={{ mb: 3 }}>
      <CardContent sx={{ py: 2 }}>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 2 }}>
          <TextField
            label={placeholder}
            variant="outlined"
            size="small"
            value={quickSearch}
            onChange={(e) => setQuickSearch(e.target.value)}
            onKeyPress={handleKeyPress}
            InputProps={{
              startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />,
            }}
            sx={{ flexGrow: 1 }}
          />
          <Button
            variant="contained"
            onClick={handleSearch}
            startIcon={<SearchIcon />}
          >
            搜尋
          </Button>
          <Button
            variant="outlined"
            onClick={handleClear}
            startIcon={<ClearIcon />}
          >
            清除
          </Button>
          <IconButton
            onClick={() => setExpanded(!expanded)}
            size="small"
          >
            {expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
          </IconButton>
        </Box>

        <Collapse in={expanded}>
          <Divider sx={{ mb: 2 }} />
          <Typography variant="subtitle2" gutterBottom>
            進階篩選條件
          </Typography>
          
          {filters.map((filter, index) => (
            <Box key={index} sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 2 }}>
              <FormControl size="small" sx={{ minWidth: 120 }}>
                <InputLabel>欄位</InputLabel>
                <Select
                  value={filter.field}
                  label="欄位"
                  onChange={(e) => updateFilter(index, 'field', e.target.value)}
                >
                  {searchFields.map((field) => (
                    <MenuItem key={field.value} value={field.value}>
                      {field.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <FormControl size="small" sx={{ minWidth: 120 }}>
                <InputLabel>運算子</InputLabel>
                <Select
                  value={filter.operator}
                  label="運算子"
                  onChange={(e) => updateFilter(index, 'operator', e.target.value)}
                >
                  {operators.map((op) => (
                    <MenuItem key={op.value} value={op.value}>
                      {op.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <TextField
                label="值"
                size="small"
                value={filter.value}
                onChange={(e) => updateFilter(index, 'value', e.target.value)}
                onKeyPress={handleKeyPress}
                sx={{ flexGrow: 1 }}
              />

              <IconButton
                size="small"
                onClick={() => removeFilter(index)}
                color="error"
              >
                <ClearIcon />
              </IconButton>
            </Box>
          ))}

          <Button
            variant="outlined"
            onClick={addFilter}
            size="small"
            sx={{ mb: 2 }}
          >
            新增篩選條件
          </Button>

          {filters.length > 0 && (
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              {filters.map((filter, index) => (
                <Chip
                  key={index}
                  label={`${searchFields.find(f => f.value === filter.field)?.label || filter.field} ${operators.find(o => o.value === filter.operator)?.label || filter.operator} "${filter.value}"`}
                  onDelete={() => removeFilter(index)}
                  size="small"
                  color="primary"
                  variant="outlined"
                />
              ))}
            </Box>
          )}
        </Collapse>
      </CardContent>
    </Card>
  );
};

export default AdvancedSearch;
