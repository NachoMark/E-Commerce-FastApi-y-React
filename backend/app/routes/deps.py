from fastapi import Depends, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
import jwt
from app.core.security import SECRET_KEY, ALGORITHM

# 1. Importamos la Interfaz (Abstracción) y la Implementación Concreta
from app.core.interfaces import AbstractUnitOfWork
from app.uow.unit_of_work import SqlAlchemyUnitOfWork
from app.models.user import User

security = HTTPBearer()

# 2. Inyectamos la base de datos real, pero la tratamos como abstracción


def get_uow() -> AbstractUnitOfWork:
    return SqlAlchemyUnitOfWork()

# 3. Actualizamos el tipo de dato de uow aquí


def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    uow: AbstractUnitOfWork = Depends(get_uow)
) -> User:
    token = credentials.credentials
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
        if email is None:
            raise HTTPException(status_code=401, detail="Token inválido")

    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="El token ha expirado")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Token inválido")

    with uow:
        user = uow.users.get_by_email(email)
        if user is None:
            raise HTTPException(
                status_code=401, detail="Usuario no encontrado")
        return user


def get_current_admin_user(current_user: User = Depends(get_current_user)) -> User:
    if current_user.role != "admin":
        raise HTTPException(
            status_code=403, detail="No tienes permisos suficientes (Solo Admin)")
    return current_user
