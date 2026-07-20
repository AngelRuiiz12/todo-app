# Corazón de nuestra app. Aqui inicializaremos FastAPI y conectaremos todas las rutas.
import crud
import models
import schemas
from database import Sessionlocal, engine
from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

models.Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],  # Permite todos los métodos (GET, POST, PUT, DELETE)
    allow_headers=["*"],  # Permite todas las cabeceras
)


def get_db():
    with Sessionlocal() as db:
        yield db


@app.get("/")
def read_root():
    return {"message": "Hello, Portfolio! My Todo App backend is running."}


@app.get("/tasks", response_model=list[schemas.TaskResponse])
def read_tasks(skip: int = 0, limit: int = 10, db: Session = Depends(get_db)):
    return crud.get_tasks(db=db, skip=skip, limit=limit)


@app.post("/tasks", response_model=schemas.TaskResponse)
def create_task(task: schemas.TaskCreate, db: Session = Depends(get_db)):
    return crud.create_task(db=db, task=task)


@app.put("/tasks/{task_id}", response_model=schemas.TaskResponse)
def update_task(task_id: int, task: schemas.TaskCreate, db: Session = Depends(get_db)):
    db_task = crud.get_task(db=db, task_id=task_id)

    if db_task is None:
        raise HTTPException(status_code=404, detail="Task not found")

    return crud.update_task(db=db, db_task=db_task, task_update=task)


@app.delete("/tasks/{task_id}")
def delete_task(task_id: int, db: Session = Depends(get_db)):
    db_task = crud.get_task(db=db, task_id=task_id)

    if db_task is None:
        raise HTTPException(status_code=404, detail="Task not found")

    crud.delete_task(db=db, db_task=db_task)
    return {"message": "Task deleted successfully", "deleted_id": task_id}
