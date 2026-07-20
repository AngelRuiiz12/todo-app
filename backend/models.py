# Aqui definiremos como son nuestras tablas en la bbdd usando SQLAlchemy.
from database import Base
from sqlalchemy import String
from sqlalchemy.orm import Mapped, mapped_column


class Task(Base):
    __tablename__ = "tasks"

    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str] = mapped_column(String(100), index=True)
    completed: Mapped[bool] = mapped_column(default=False)
