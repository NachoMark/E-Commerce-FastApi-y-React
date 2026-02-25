from sqlmodel import Session, select
from app.models.cart import CartItem
from app.repositories.base import BaseRepository

class CartRepository(BaseRepository[CartItem]):
    def __init__(self, session: Session):
        super().__init__(session, CartItem)

    # Buscar si un usuario ya tiene un producto específico en su carrito
    def get_by_user_and_product(self, user_id: int, product_id: int) -> CartItem | None:
        statement = select(CartItem).where(
            CartItem.user_id == user_id, 
            CartItem.product_id == product_id
        )
        return self.session.exec(statement).first()

    # Traer todo el carrito de un usuario
    def get_by_user(self, user_id: int) -> list[CartItem]:
        statement = select(CartItem).where(CartItem.user_id == user_id)
        return self.session.exec(statement).all()