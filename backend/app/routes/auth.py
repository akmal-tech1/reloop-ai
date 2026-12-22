"""ReLoop auth route stubs (Phase 1)."""
from fastapi import APIRouter, HTTPException, status

from .. import schemas

router = APIRouter()


@router.post("/register", response_model=schemas.UserOut, status_code=status.HTTP_201_CREATED, tags=["auth"])
def register(user: schemas.UserCreate):
    raise HTTPException(status_code=501, detail="Not implemented in Phase 1")


@router.post("/login", response_model=schemas.Token, tags=["auth"])
def login(credentials: schemas.LoginRequest):
    raise HTTPException(status_code=501, detail="Not implemented in Phase 1")


@router.post("/logout", tags=["auth"])
def logout():
    return {"detail": "Logged out (client-side token clearance)"}
