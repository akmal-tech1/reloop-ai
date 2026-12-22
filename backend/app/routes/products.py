"""ReLoop product route stubs (Phase 1)."""
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from ..database import get_db
from .. import schemas, models

router = APIRouter()


@router.post("/", response_model=schemas.ProductOut, status_code=status.HTTP_201_CREATED, tags=["products"])
def create_product(product: schemas.ProductCreate, db: Session = Depends(get_db)):
    # TODO Phase 2: persist product, handle image uploads
    raise HTTPException(status_code=501, detail="Not implemented in Phase 1")


@router.get("/", response_model=list[schemas.ProductOut], tags=["products"])
def list_products(db: Session = Depends(get_db), skip: int = 0, limit: int = 50):
    # TODO Phase 2: query products with filters/search
    raise HTTPException(status_code=501, detail="Not implemented in Phase 1")


@router.get("/{product_id}", response_model=schemas.ProductOut, tags=["products"])
def get_product(product_id: int, db: Session = Depends(get_db)):
    raise HTTPException(status_code=501, detail="Not implemented in Phase 1")


@router.put("/{product_id}", response_model=schemas.ProductOut, tags=["products"])
def update_product(product_id: int, update: schemas.ProductUpdate, db: Session = Depends(get_db)):
    raise HTTPException(status_code=501, detail="Not implemented in Phase 1")


@router.delete("/{product_id}", status_code=status.HTTP_204_NO_CONTENT, tags=["products"])
def delete_product(product_id: int, db: Session = Depends(get_db)):
    raise HTTPException(status_code=501, detail="Not implemented in Phase 1")
