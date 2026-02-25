from typing import Generic, TypeVar, Type, Any
from sqlmodel import Session, SQLModel
from app.core.interfaces import AbstractRepository

ModelType = TypeVar("ModelType", bound=SQLModel)


class BaseRepository(AbstractRepository, Generic[ModelType]):
    def __init__(self, session: Session, model: Type[ModelType]):
        self.session = session
        self.model = model

    def add(self, entity: ModelType) -> ModelType:
        self.session.add(entity)
        return entity

    def get_by_id(self, id: int) -> ModelType | None:
        return self.session.get(self.model, id)

    def delete(self, entity: ModelType) -> None:
        self.session.delete(entity)
