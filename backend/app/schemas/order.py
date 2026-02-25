from pydantic import BaseModel, ConfigDict
from typing import List
from datetime import datetime


class OrderItemRead(BaseModel):
    id: int
    product_id: int
    quantity: int
    unit_price: float

    model_config = ConfigDict(from_attributes=True)

#Interface Segregation Principle (Principio de Segregación de Interfaces)
#No obligues a tus clientes (o a tu código) a depender de interfaces o moldes que no van a usar
class OrderStatusUpdate(BaseModel):
    status: str


class OrderRead(BaseModel):
    id: int
    user_id: int
    total_amount: float
    status: str
    created_at: datetime

    items: List[OrderItemRead] = []

    model_config = ConfigDict(from_attributes=True)
