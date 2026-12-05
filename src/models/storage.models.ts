export type StorageAreaType = 'local' | 'session';

export interface UserSettings {
  theme: 'light' | 'dark';
  rememberUsername?: string;
}

export interface CartItem {
  id: string;
  name: string;
  quantity: number;
}

export interface StorageUpdateDetail {
  key: string | null;
  oldValue: string | null;
  newValue: string | null;
  url: string;
  area: StorageAreaType;
}
