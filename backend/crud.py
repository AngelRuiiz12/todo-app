# Funciones puras que interactuan con la bbdd.
from models import Task
from schemas import TaskCreate
from sqlalchemy import select
from sqlalchemy.orm import Session


def get_tasks(db: Session, skip: int = 0, limit: int = 10):
    stmt = select(Task).offset(skip).limit(limit)

    return db.scalars(stmt).all()


def get_task(db: Session, task_id: int):
    return db.get(Task, task_id)


def create_task(db: Session, task: TaskCreate):
    new_task = Task(**task.model_dump())

    db.add(new_task)
    db.commit()
    db.refresh(new_task)

    return new_task


def update_task(db: Session, db_task: Task, task_update: TaskCreate):
    update_data = task_update.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        setattr(db_task, key, value)

    db.commit()
    db.refresh(db_task)

    return db_task


def delete_task(db: Session, db_task: Task):
    db.delete(db_task)
    db.commit()

    return db_task
