from sqlmodel import Session, select
from app.models.category import Category
from app.repositories.base import BaseRepository


class CategoryRepository(BaseRepository[Category]):
    def __init__(self, session: Session):
        super().__init__(session, Category)

    def get_all(self) -> list[Category]:
        statement = select(Category)
        return self.session.exec(statement).all()

    def get_by_id(self, id: int) -> Category | None:
        statement = select(Category).where(Category.id == id)
        return self.session.exec(statement).first()

    def add(self, category: Category):
        self.session.add(category)
        return category

    def update(self, category: Category):
        self.session.add(category)
        return category

    def delete(self, category: Category):
        self.session.delete(category)
