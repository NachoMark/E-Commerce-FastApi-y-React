from sqlmodel import SQLModel
from typing import Optional


class ProductCreate(SQLModel):
    name: str
    description: str | None = None
    price: float
    stock_actual: int = 0
    stock_minimo: int = 0
    category_id: int | None = None
    image_url: str | None = None

class ProductUpdate(SQLModel):
    name: Optional[str] = None
    description: Optional[str] = None
    price: Optional[float] = None
    stock_actual: Optional[int] = None
    stock_minimo: Optional[int] = None
    category_id: Optional[int] = None
    image_url: Optional[str] = None
