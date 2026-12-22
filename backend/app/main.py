"""ReLoop FastAPI application (Phase 1).

Routes are registered here. Business logic and AI integration live in later
phases; this phase wires up the API skeleton for users, products and orders.
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import engine, Base
from . import models  # noqa: F401  (registers models with Base)
from .routes import users, products, orders, auth

# Create tables (in production, manage schema with Alembic migrations)
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="ReLoop API",
    description="AI-powered second-hand product marketplace API (Phase 1 skeleton).",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5500",
        "http://127.0.0.1:5500",
        "http://localhost:8000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/auth", tags=["auth"])
app.include_router(users.router, prefix="/users", tags=["users"])
app.include_router(products.router, prefix="/products", tags=["products"])
app.include_router(orders.router, prefix="/orders", tags=["orders"])


@app.get("/health", tags=["system"])
def health():
    return {"status": "ok", "service": "reloop-api"}
