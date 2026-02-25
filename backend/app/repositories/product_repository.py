from sqlmodel import Session, select
from app.models.product import Product
from app.repositories.base import BaseRepository


class ProductRepository(BaseRepository[Product]):
    def __init__(self, session: Session):
        super().__init__(session, Product)

    def get_all(self, category_id: int | None = None, search: str | None = None):
        statement = select(Product)

        # Si nos envían una categoría, filtramos por categoría
        if category_id:
            statement = statement.where(Product.category_id == category_id)

        # Si nos envían una palabra, buscamos en el nombre (ignorando mayúsculas/minúsculas con ilike)
        if search:
            statement = statement.where(Product.name.ilike(f"%{search}%"))

        return self.session.exec(statement).all()
