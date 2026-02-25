export interface Product {
  id: number;
  name: string;
  description: string | null;
  price: number;
  stock_actual: number;
  stock_minimo: number;
  category_id: number | null;
  owner_id: number | null;
  image_url: string;
}