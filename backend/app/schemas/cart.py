from sqlmodel import SQLModel


class CartItemCreate(SQLModel):
    product_id: int
    quantity: int = 1
