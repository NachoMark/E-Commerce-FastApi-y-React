# from ast import stmt
from sqlmodel import Session, select
from sqlalchemy.orm import joinedload
from app.models.order import Order, OrderItem
from app.repositories.base import BaseRepository
from app.core.interfaces import AbstractOrderRepository


class OrderRepository(BaseRepository[Order], AbstractOrderRepository):
    def __init__(self, session: Session):
        super().__init__(session, Order)

    def get_by_user(self, user_id: int):
        statement = (
            select(Order)
            .where(Order.user_id == user_id)
            .options(joinedload(Order.items))
        )
        return self.session.exec(statement).unique().all()

    def get_all(self):
        # Le decimos explícitamente que traiga al usuario, los items, y los productos de esos items
        stmt = select(Order).options(
            joinedload(Order.user),
            joinedload(Order.items).joinedload(OrderItem.product)
        ).order_by(Order.created_at.desc())

        return self.session.exec(stmt).unique().all()
