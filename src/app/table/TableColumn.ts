export interface TableColumn<T = any> {
  key: keyof T | string;
  label: string;
  align?: 'right' | 'left';
  sortable?: boolean;
  cell?: (row: T) => string;
  sortKey?: (row: T) => string | number;
}
