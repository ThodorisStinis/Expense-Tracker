export type Categories = {
  id: number;
  expense: string;
  label: string;
  amount: number;
  color: string;
}[];

export type AMOUNT = {
  id: string;
  fee: number;
  category: string;
  date: string;
  dataDate: string;
  persentage?: number;
  description?: string;
};
