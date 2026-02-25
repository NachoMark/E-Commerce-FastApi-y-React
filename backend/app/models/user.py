from sqlmodel import SQLModel, Field, Relationship


class User(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    email: str = Field(unique=True, index=True)
    hashed_password: str
    role: str = Field(default="client")  # "user" o "admin"

    products: list["Product"] = Relationship(back_populates="owner")
    cart_items: list["CartItem"] = Relationship(back_populates="user")
