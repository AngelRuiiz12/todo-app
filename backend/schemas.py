# Con Pydantic definimos qué datos esperamos recibir del frontend y qué datos le vamos a enviar.
from pydantic import BaseModel


class TaskBase(BaseModel):
    title: str
    completed: bool = False


class TaskCreate(TaskBase):
    pass


class TaskResponse(TaskBase):
    id: int

    model_config = {"from_attributes": True}
