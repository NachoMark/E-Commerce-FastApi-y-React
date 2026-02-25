from fastapi import HTTPException
from app.core.interfaces import AbstractUnitOfWork
from app.schemas.product import ProductCreate, ProductUpdate
from app.models.product import Product


class ProductService:
    @staticmethod
    def create_product(product_data: ProductCreate, owner_id: int, uow: AbstractUnitOfWork):
        with uow:
            new_product = Product(
                **product_data.model_dump(),
                owner_id=owner_id
            )
            uow.products.add(new_product)
            uow.commit()
            uow.session.refresh(new_product)
            return new_product

    @staticmethod
    def get_all_products(uow: AbstractUnitOfWork, category_id: int | None = None, search: str | None = None):
        with uow:
            return uow.products.get_all(category_id, search)

    @staticmethod
    def get_product_by_id(product_id: int, uow: AbstractUnitOfWork):
        with uow:
            return uow.products.get_by_id(product_id)

    # NUEVO: Actualizar Producto
    @staticmethod
    def update_product(product_id: int, product_data: ProductUpdate, uow: AbstractUnitOfWork):
        with uow:
            product = uow.products.get_by_id(product_id)
            if not product:
                raise HTTPException(
                    status_code=404, detail="Producto no encontrado")

            # Actualizamos solo los campos que nos enviaron
            if product_data.name is not None:
                product.name = product_data.name
            if product_data.description is not None:
                product.description = product_data.description
            if product_data.price is not None:
                product.price = product_data.price
            if product_data.stock_actual is not None:
                product.stock_actual = product_data.stock_actual
            if product_data.stock_minimo is not None:
                product.stock_minimo = product_data.stock_minimo
            if product_data.category_id is not None:
                product.category_id = product_data.category_id
            if product_data.image_url is not None:
                product.image_url = product_data.image_url

            uow.commit()
            uow.session.refresh(product)
            return product

    # NUEVO: Eliminar Producto
    @staticmethod
    def delete_product(product_id: int, uow: AbstractUnitOfWork):
        with uow:
            product = uow.products.get_by_id(product_id)
            if not product:
                raise HTTPException(
                    status_code=404, detail="Producto no encontrado")
            uow.products.delete(product)
            uow.commit()
            return {"mensaje": "Producto eliminado exitosamente"}

    # NUEVO: Actualizar solo la imagen
    @staticmethod
    def update_product_image(product_id: int, image_url: str, uow: AbstractUnitOfWork):
        with uow:
            product = uow.products.get_by_id(product_id)
            if not product:
                raise HTTPException(
                    status_code=404, detail="Producto no encontrado")
            product.image_url = image_url
            uow.commit()
            uow.session.refresh(product)
            return product
