export interface CartItemCreate {
  product_id: number;
  quantity: number;
}

export interface CartItem {
  id: number;
  user_id: number;
  product_id: number;
  quantity: number;
}