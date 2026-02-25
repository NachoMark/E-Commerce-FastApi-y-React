from typing import List
from fastapi import APIRouter, Depends, HTTPException
from app.schemas.category import CategoryCreate, CategoryUpdate, CategoryRead
from app.services.category_service import CategoryService
from app.core.interfaces import AbstractUnitOfWork
from app.models.user import User
from app.routes.deps import get_uow, get_current_admin_user

router = APIRouter()


@router.post("/", response_model=CategoryRead)
def create_category(
    category: CategoryCreate,
    uow: AbstractUnitOfWork = Depends(get_uow),
    current_user: User = Depends(get_current_admin_user)
):
    return CategoryService.create_category(category, uow)


@router.get("/", response_model=List[CategoryRead])
def list_categories(uow: AbstractUnitOfWork = Depends(get_uow)):
    return CategoryService.get_all(uow)


@router.put("/{category_id}", response_model=CategoryRead)
def update_category(
    category_id: int,
    category: CategoryUpdate,
    uow: AbstractUnitOfWork = Depends(get_uow),
    current_user: User = Depends(get_current_admin_user)
):
    updated = CategoryService.update_category(category_id, category, uow)
    if not updated:
        raise HTTPException(status_code=404, detail="Categoría no encontrada")
    return updated


@router.delete("/{category_id}")
def delete_category(
    category_id: int,
    uow: AbstractUnitOfWork = Depends(get_uow),
    current_user: User = Depends(get_current_admin_user)
):
    success = CategoryService.delete_category(category_id, uow)
    if not success:
        raise HTTPException(status_code=404, detail="Categoría no encontrada")
    return {"message": "Categoría eliminada con éxito"}
