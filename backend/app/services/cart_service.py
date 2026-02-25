from fastapi import HTTPException
from app.core.interfaces import AbstractUnitOfWork
from app.schemas.cart import CartItemCreate
from app.models.cart import CartItem

class CartService:
    @staticmethod
    def add_to_cart(user_id: int, item_data: CartItemCreate, uow: AbstractUnitOfWork):
        with uow:
            # 1. Verificamos si el producto existe
            product = uow.products.get_by_id(item_data.product_id)
            if not product:
                raise HTTPException(status_code=404, detail="Producto no encontrado")

            # 2. Verificamos si hay stock suficiente
            if product.stock_actual < item_data.quantity:
                raise HTTPException(status_code=400, detail="No hay suficiente stock disponible")

            # 3. Buscamos si ya está en el carrito
            existing_item = uow.cart_items.get_by_user_and_product(user_id, item_data.product_id)

            if existing_item:
                # Si ya existe, le sumamos la cantidad
                existing_item.quantity += item_data.quantity
            else:
                # Si no existe, creamos un nuevo registro
                new_item = CartItem(user_id=user_id, product_id=item_data.product_id, quantity=item_data.quantity)
                uow.cart_items.add(new_item)

            uow.commit()
            return {"mensaje": "Producto agregado al carrito exitosamente"}

    @staticmethod
    def get_user_cart(user_id: int, uow: AbstractUnitOfWork):
        with uow:
            return uow.cart_items.get_by_user(user_id)