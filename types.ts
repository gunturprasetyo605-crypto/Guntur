
export interface LineItem {
  id: string;
  name: string;
  quantity: number;
  priceSar: number;
  subtotalSar: number;
}

export interface BuyerData {
  name: string;
  phone: string;
  period: string;
}

export interface Invoice {
  id: string;
  buyer: BuyerData;
  kursReal: number;
  items: LineItem[];
  totalSar: number;
  totalIdr: number;
  dateCreated: string;
  companyName: string;
  logoUrl?: string;
}

export type ViewState = 'FORM' | 'HISTORY' | 'PREVIEW';
