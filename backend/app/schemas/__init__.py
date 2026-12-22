"""ReLoop Pydantic schemas (Phase 1).

Request/response validation for users, products and orders.
AI-related fields reserved for the later AI phase.
"""
from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime


# ---- Users ----
class UserBase(BaseModel):
    email: EmailStr
    full_name: str
    role: Optional[str] = "buyer"


class UserCreate(UserBase):
    password: str


class UserUpdate(BaseModel):
    full_name: Optional[str] = None
    password: Optional[str] = None


class UserOut(UserBase):
    id: int
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


# ---- Products ----
class ProductBase(BaseModel):
    title: str
    description: Optional[str] = None
    category: Optional[str] = None
    condition: Optional[str] = None
    price: float
    location: Optional[str] = None


class ProductCreate(ProductBase):
    pass


class ProductUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    category: Optional[str] = None
    condition: Optional[str] = None
    price: Optional[float] = None
    location: Optional[str] = None
    is_active: Optional[bool] = None


class ProductOut(ProductBase):
    id: int
    seller_id: int
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True


# ---- Orders ----
class OrderItemBase(BaseModel):
    product_id: int
    quantity: int = 1
    price: float


class OrderBase(BaseModel):
    total: float
    status: Optional[str] = "pending"


class OrderOut(OrderBase):
    id: int
    buyer_id: int
    created_at: datetime

    class Config:
        from_attributes = True


# ---- Auth ----
class LoginRequest(BaseModel):
    email: EmailStr
    password: str
