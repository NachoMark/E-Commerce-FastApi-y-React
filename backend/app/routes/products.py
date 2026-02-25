from fastapi import APIRouter, Depends, HTTPException
from app.schemas.product import ProductCreate, ProductUpdate
from app.services.product_service import ProductService
from app.core.interfaces import AbstractUnitOfWork
from app.models.user import User
from app.routes.deps import get_uow, get_current_admin_user
# import shutil
# import os

router = APIRouter()


@router.post("/")
def create_product(
    product: ProductCreate,
    uow: AbstractUnitOfWork = Depends(get_uow),
    current_user: User = Depends(get_current_admin_user)
):
    return ProductService.create_product(product, current_user.id, uow)


@router.get("/")
def list_products(category_id: int | None = None, search: str | None = None, uow: AbstractUnitOfWork = Depends(get_uow)):
    return ProductService.get_all_products(uow, category_id, search)


@router.get("/{product_id}")
def get_product(product_id: int, uow: AbstractUnitOfWork = Depends(get_uow)):
    product = ProductService.get_product_by_id(product_id, uow)
    if not product:
        raise HTTPException(status_code=404, detail="Producto no encontrado")
    return product


@router.put("/{product_id}")
def update_product(
    product_id: int,
    product: ProductUpdate,
    uow: AbstractUnitOfWork = Depends(get_uow),
    current_user: User = Depends(get_current_admin_user)
):
    return ProductService.update_product(product_id, product, uow)


@router.delete("/{product_id}")
def delete_product(
    product_id: int,
    uow: AbstractUnitOfWork = Depends(get_uow),
    current_user: User = Depends(get_current_admin_user)
):
    return ProductService.delete_product(product_id, uow)


@router.post("/{product_id}/image")
def upload_product_image(
    product_id: int,
    uow: AbstractUnitOfWork = Depends(get_uow),
    current_user: User = Depends(get_current_admin_user)
):

    return ProductService.update_product_image(product_id, uow, owner_id=current_user.id,)
