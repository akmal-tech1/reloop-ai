"""ReLoop service layer stubs (Phase 1).

Business logic for users, products, orders and (later) AI lives here.
"""
from .. import models, schemas


def get_user_by_email(db, email: str):
    # TODO Phase 2: query DB
    return None


def create_user_service(db, user_in: schemas.UserCreate):
    # TODO Phase 2: hash password, persist
    return None


def list_products_service(db, skip: int = 0, limit: int = 50):
    # TODO Phase 2: query DB with filters
    return []


def create_product_service(db, product_in: schemas.ProductCreate, seller_id: int):
    # TODO Phase 2: persist product and images
    return None
