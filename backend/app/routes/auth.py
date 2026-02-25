from fastapi import APIRouter, Depends
from app.schemas.user import UserCreate, Token
from app.services.user_service import UserService
from app.core.interfaces import AbstractUnitOfWork
from app.routes.deps import get_uow

router = APIRouter()


@router.post("/register")
def register_user(user: UserCreate, uow: AbstractUnitOfWork = Depends(get_uow)):
    # La ruta solo recibe los datos y se los pasa al servicio
    new_user = UserService.register_user(user, uow)
    return {"mensaje": "Usuario creado exitosamente", "email": new_user.email}


@router.post("/login", response_model=Token)
def login_user(user: UserCreate, uow: AbstractUnitOfWork = Depends(get_uow)):
    # Delegamos toda la lógica al servicio
    access_token = UserService.authenticate_user(user, uow)

    # Devolvemos el token en el formato estándar
    return {"access_token": access_token, "token_type": "bearer"}
