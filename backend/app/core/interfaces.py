from abc import ABC, abstractmethod
from typing import Any, List

# 1. El contrato base (lo que todos tienen en común)
#Open/Closed Principle (Principio de Abierto/Cerrado)
#El software debe estar abierto para extenderse (añadir cosas nuevas), pero cerrado para modificarse (no romper lo viejo).
class AbstractRepository(ABC):
    @abstractmethod
    def add(self, entity: Any) -> Any:
        pass

    @abstractmethod
    def get_by_id(self, id: int) -> Any | None:
        pass

    @abstractmethod
    def delete(self, entity: Any) -> None:
        pass

# 2. Contratos específicos (Segregación de Interfaces)


class AbstractUserRepository(AbstractRepository, ABC):
    @abstractmethod
    def get_by_email(self, email: str) -> Any | None:
        pass


class AbstractProductRepository(AbstractRepository, ABC):
    @abstractmethod
    def get_all(self, category_id: int | None = None, search: str | None = None) -> List[Any]:
        pass


class AbstractCategoryRepository(AbstractRepository, ABC):
    @abstractmethod
    def get_all(self) -> List[Any]:
        pass


class AbstractCartRepository(AbstractRepository, ABC):
    @abstractmethod
    def get_by_user_and_product(self, user_id: int, product_id: int) -> Any | None:
        pass

    @abstractmethod
    def get_by_user(self, user_id: int) -> List[Any]:
        pass


class AbstractOrderRepository(AbstractRepository):
    @abstractmethod
    def get_by_user(self, user_id: int) -> list:
        pass

# 3. La Unidad de Trabajo usa los contratos específicos


class AbstractUnitOfWork(ABC):
    users: AbstractUserRepository
    products: AbstractProductRepository
    categories: AbstractCategoryRepository
    cart_items: AbstractCartRepository
    orders: AbstractOrderRepository

    @abstractmethod
    def __enter__(self) -> "AbstractUnitOfWork":
        pass

    @abstractmethod
    def __exit__(self, exc_type, exc_val, traceback):
        pass

    @abstractmethod
    def commit(self):
        pass

    @abstractmethod
    def rollback(self):
        pass
