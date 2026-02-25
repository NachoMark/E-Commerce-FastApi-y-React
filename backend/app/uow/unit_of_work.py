from sqlmodel import Session
from app.core.database import engine
from app.core.interfaces import AbstractUnitOfWork
from app.repositories.user_repository import UserRepository
from app.repositories.product_repository import ProductRepository
from app.repositories.category_repository import CategoryRepository
from app.repositories.order_repository import OrderRepository
from app.repositories.cart_repository import CartRepository

# Le cambiamos el nombre para indicar que esta es la implementación con SQLAlchemy/SQLModel
class SqlAlchemyUnitOfWork(AbstractUnitOfWork):
    def __init__(self):
        self.session = Session(engine)
        self.users = UserRepository(self.session)
        self.products = ProductRepository(self.session)
        self.categories = CategoryRepository(self.session)
        self.cart_items = CartRepository(self.session)
        self.orders = OrderRepository(self.session)
    def __enter__(self):
        return self

    def __exit__(self, exc_type, exc_val, traceback):
        if exc_type is not None:
            self.rollback()
        self.session.close()

    def commit(self):
        self.session.commit()

    def rollback(self):
        self.session.rollback()