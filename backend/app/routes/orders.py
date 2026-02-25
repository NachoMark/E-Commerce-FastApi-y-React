from typing import List
from fastapi import APIRouter, Depends
from app.services.order_service import OrderService
from app.core.interfaces import AbstractUnitOfWork
from app.models.user import User
from app.routes.deps import get_current_admin_user, get_uow, get_current_user
from app.schemas.order import OrderRead, OrderStatusUpdate

router = APIRouter()

#Dependency Inversion Principle (Principio de Inversión de Dependencias)
#Los módulos de alto nivel  no deben depender de los módulos de bajo nivel. Ambos deben depender de abstracciones
@router.post("/checkout")
def process_checkout(
    uow: AbstractUnitOfWork = Depends(get_uow),
    current_user: User = Depends(get_current_user)
):
    return OrderService.checkout(current_user.id, uow)


@router.get("/", response_model=List[OrderRead])
def view_orders(
    uow: AbstractUnitOfWork = Depends(get_uow),
    current_user: User = Depends(get_current_user)
):
    return OrderService.get_user_orders(current_user.id, uow)


@router.get("/all", response_model=List[OrderRead])
def get_all_orders(uow: AbstractUnitOfWork = Depends(get_uow), current_user: User = Depends(get_current_admin_user)):
    with uow:
        return uow.orders.get_all()


@router.patch("/{order_id}/status")
def update_order_status(
    order_id: int,
    status_data: OrderStatusUpdate,
    uow: AbstractUnitOfWork = Depends(get_uow),
    current_admin: User = Depends(get_current_admin_user)
):
    return OrderService.update_status(order_id, status_data.status, uow)
