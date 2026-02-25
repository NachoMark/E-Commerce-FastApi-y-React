from sqlmodel import SQLModel, Field, Relationship
from typing import Optional


class CartItem(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    user_id: int = Field(foreign_key="user.id")
    product_id: int = Field(foreign_key="product.id")
    quantity: int = Field(default=1)

    # Relaciones para poder acceder a los datos del usuario y del producto fácilmente
    user: Optional["User"] = Relationship(back_populates="cart_items")
    product: Optional["Product"] = Relationship()
