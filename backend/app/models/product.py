"""Product model (Phase 1).

AI-related columns (embedding, suggested_price, tags) are reserved for the
later AI integration phase.
"""
from sqlalchemy import Column, Integer, String, Text, ForeignKey, Numeric, DateTime, Boolean
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func

from ..database import Base


class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    description = Column(Text)
    category = Column(String(100), index=True)
    condition = Column(String(50))
    price = Column(Numeric(10, 2), nullable=False)
    location = Column(String(255))
    seller_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    seller = relationship("User", back_populates="products")
    order_items = relationship("OrderItem", back_populates="product")
