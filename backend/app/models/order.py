from sqlmodel import SQLModel, Field, Relationship
from typing import Optional, List
from datetime import datetime, timezone


class OrderItem(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    order_id: int = Field(foreign_key="order.id")
    product_id: int = Field(foreign_key="product.id")
    quantity: int
    unit_price: float  # El precio al momento de la compra

    order: Optional["Order"] = Relationship(back_populates="items")
    product: Optional["Product"] = Relationship()


class Order(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    user_id: int = Field(foreign_key="user.id")
    total_amount: float
    status: str = Field(default="completed")
    created_at: datetime = Field(
        default_factory=lambda: datetime.now(timezone.utc))

    items: List[OrderItem] = Relationship(back_populates="order")
    user: Optional["User"] = Relationship()
