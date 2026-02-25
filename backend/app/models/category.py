from sqlmodel import SQLModel, Field, Relationship


class Category(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    name: str = Field(unique=True, index=True)
    description: str | None = None

    # Relación: Una categoría tiene muchos productos
    products: list["Product"] = Relationship(back_populates="category")
