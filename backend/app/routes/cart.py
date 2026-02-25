from fastapi import APIRouter, Depends
from app.schemas.cart import CartItemCreate
from app.services.cart_service import CartService
from app.core.interfaces import AbstractUnitOfWork
from app.models.user import User
from app.routes.deps import get_uow, get_current_user

router = APIRouter()


@router.post("/")
def add_item_to_cart(
    item: CartItemCreate,
    uow: AbstractUnitOfWork = Depends(get_uow),
    current_user: User = Depends(get_current_user)
):
    return CartService.add_to_cart(current_user.id, item, uow)


@router.get("/")
def view_cart(
    uow: AbstractUnitOfWork = Depends(get_uow),
    current_user: User = Depends(get_current_user)
):
    return CartService.get_user_cart(current_user.id, uow)
