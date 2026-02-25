from sqlmodel import SQLModel, Field, Relationship
from typing import Optional


class Product(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    name: str = Field(index=True)
    description: str | None = None
    price: float

    stock_actual: int = Field(default=0)
    stock_minimo: int = Field(default=0)

    owner_id: int | None = Field(default=None, foreign_key="user.id")
    owner: "User" = Relationship(back_populates="products")

    category_id: int | None = Field(default=None, foreign_key="category.id")
    category: Optional["Category"] = Relationship(back_populates="products")

    image_url: Optional[str] = None
