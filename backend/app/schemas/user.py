from sqlmodel import SQLModel


class UserCreate(SQLModel):
    email: str
    password: str
    role: str = "client"


class Token(SQLModel):
    access_token: str
    token_type: str
