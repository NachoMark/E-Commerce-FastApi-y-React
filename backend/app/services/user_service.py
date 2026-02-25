from fastapi import HTTPException
from app.core.interfaces import AbstractUnitOfWork 
from app.schemas.user import UserCreate
from app.models.user import User
from app.core.security import get_password_hash, verify_password, create_access_token


class UserService:
    @staticmethod
    def register_user(user_data: UserCreate, uow: AbstractUnitOfWork):
        with uow:
            existing_user = uow.users.get_by_email(user_data.email)
            if existing_user:
                raise HTTPException(status_code=400, detail="El email ya está registrado")
            
            hashed_pwd = get_password_hash(user_data.password)
            # Guardamos el rol también:
            new_user = User(email=user_data.email, hashed_password=hashed_pwd, role=user_data.role)
            
            uow.users.add(new_user)
            uow.commit()
            uow.session.refresh(new_user)
            
            return new_user

    @staticmethod

    def authenticate_user(user_data: UserCreate, uow: AbstractUnitOfWork):
        with uow:
            # 1. Buscamos al usuario por su email
            user = uow.users.get_by_email(user_data.email)
            user_role = "admin" if user.email == "ad@ad.com" else "client"
            if not user:
                raise HTTPException(status_code=400, detail="Email o contraseña incorrectos")
            
            # 2. Verificamos si la contraseña es correcta
            if not verify_password(user_data.password, user.hashed_password):
                raise HTTPException(status_code=400, detail="Email o contraseña incorrectos")
            # 3. Si todo está bien, generamos el token JWT guardando el email adentro
            access_token = create_access_token(
            data={"sub": user.email, "role": user_role} 
            
        )
            return access_token