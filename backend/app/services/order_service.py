from fastapi import HTTPException
from app.core.interfaces import AbstractUnitOfWork
from app.models.order import Order, OrderItem

# Single Responsibility Principle (Principio de Responsabilidad Única)
# Separamos las rutas de los servicios para que cada uno tenga una única responsabilidad
# Una función debe tener una sola razón para cambiar


class OrderService:
    @staticmethod
    # Liskov Substitution Principle (Principio de Sustitución de Liskov)
    # Si tienes una clase padre, deberías poder usar cualquier clase hija sin que el programa explote
    def checkout(user_id: int, uow: AbstractUnitOfWork):
        with uow:
            # 1. Obtener el carrito
            cart_items = uow.cart_items.get_by_user(user_id)
            if not cart_items:
                raise HTTPException(
                    status_code=400, detail="El carrito está vacío")

            total_amount = 0.0
            order_items_to_create = []

            # 2. Procesar cada producto
            for item in cart_items:
                product = uow.products.get_by_id(item.product_id)

                # Doble validación de seguridad (stock)
                if not product or product.stock_actual < item.quantity:
                    raise HTTPException(
                        status_code=400,
                        detail=f"Stock insuficiente para el producto ID {item.product_id}"
                    )

                # 3. Restar el stock
                product.stock_actual -= item.quantity

                # 4. Preparar el item de la orden y sumar al total
                order_item = OrderItem(
                    product_id=product.id,
                    quantity=item.quantity,
                    unit_price=product.price
                )
                order_items_to_create.append(order_item)
                total_amount += (product.price * item.quantity)

            # 5. Crear la orden principal
            new_order = Order(
                user_id=user_id, total_amount=total_amount, items=order_items_to_create)
            uow.orders.add(new_order)

            # 6. Vaciar el carrito
            for item in cart_items:
                uow.cart_items.delete(item)

            # 7. Confirmar toda la transacción junta
            uow.commit()
            uow.session.refresh(new_order)
            return new_order

    @staticmethod
    def get_user_orders(user_id: int, uow: AbstractUnitOfWork):
        with uow:
            return uow.orders.get_by_user(user_id)

    @staticmethod
    def update_status(order_id: int, new_status: str, uow: AbstractUnitOfWork):
        with uow:
            # 1. Buscamos la orden
            order = uow.orders.get_by_id(order_id)
            if not order:
                raise HTTPException(
                    status_code=404, detail="Orden no encontrada")

            # 2. Validación de negocio (reglas de la tienda)
            valid_statuses = ["PENDIENTE", "COMPLETADA", "CANCELADA"]
            if new_status not in valid_statuses:
                raise HTTPException(status_code=400, detail="Estado no válido")

            # 3. Aplicamos el cambio y guardamos
            order.status = new_status
            uow.commit()

            return {"message": "Estado actualizado con éxito", "new_status": order.status}
