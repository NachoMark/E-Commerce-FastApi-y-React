from app.models.category import Category
from app.schemas.category import CategoryCreate, CategoryUpdate
from app.core.interfaces import AbstractUnitOfWork

class CategoryService:
    @staticmethod
    def get_all(uow: AbstractUnitOfWork):
        with uow:
            return uow.categories.get_all()

    @staticmethod
    def create_category(data: CategoryCreate, uow: AbstractUnitOfWork):
        with uow:
            new_category = Category(name=data.name, description=data.description)
            uow.categories.add(new_category)
            uow.commit()
            uow.session.refresh(new_category)
            return new_category

    @staticmethod
    def update_category(category_id: int, data: CategoryUpdate, uow: AbstractUnitOfWork):
        with uow:
            category = uow.categories.get_by_id(category_id)
            if not category:
                return None
            
            update_data = data.model_dump(exclude_unset=True)
            for key, value in update_data.items():
                setattr(category, key, value)
                
            uow.commit()
            uow.session.refresh(category)
            return category

    @staticmethod
    def delete_category(category_id: int, uow: AbstractUnitOfWork):
        with uow:
            category = uow.categories.get_by_id(category_id)
            if category:
                uow.categories.delete(category)
                uow.commit()
                return True
            return False