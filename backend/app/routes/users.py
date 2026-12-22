"""ReLoop API route stubs (Phase 1).

Endpoints are declared with placeholder implementations. Real database
business logic and AI integration are implemented in later phases.
"""
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from ..database import get_db
from .. import schemas, models

router = APIRouter()


@router.post("/", response_model=schemas.UserOut, status_code=status.HTTP_201_CREATED, tags=["users"])
def create_user(user: schemas.UserCreate, db: Session = Depends(get_db)):
    # TODO Phase 2: hash password, check unique email, persist user
    raise HTTPException(status_code=501, detail="Not implemented in Phase 1")


@router.get("/{user_id}", response_model=schemas.UserOut, tags=["users"])
def get_user(user_id: int, db: Session = Depends(get_db)):
    raise HTTPException(status_code=501, detail="Not implemented in Phase 1")


@router.get("/", response_model=list[schemas.UserOut], tags=["users"])
def list_users(db: Session = Depends(get_db)):
    raise HTTPException(status_code=501, detail="Not implemented in Phase 1")
