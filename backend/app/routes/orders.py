"""ReLoop order route stubs (Phase 1)."""
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from ..database import get_db
from .. import schemas, models

router = APIRouter()


@router.post("/", response_model=schemas.OrderOut, status_code=status.HTTP_201_CREATED, tags=["orders"])
def create_order(order: schemas.OrderBase, db: Session = Depends(get_db)):
    # TODO Phase 2: persist order, integrate payments
    raise HTTPException(status_code=501, detail="Not implemented in Phase 1")


@router.get("/", response_model=list[schemas.OrderOut], tags=["orders"])
def list_orders(db: Session = Depends(get_db)):
    raise HTTPException(status_code=501, detail="Not implemented in Phase 1")


@router.get("/{order_id}", response_model=schemas.OrderOut, tags=["orders"])
def get_order(order_id: int, db: Session = Depends(get_db)):
    raise HTTPException(status_code=501, detail="Not implemented in Phase 1")
