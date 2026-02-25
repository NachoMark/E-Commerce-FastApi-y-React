from fastapi import FastAPI
from app.core.database import engine
from app.models.user import User
from fastapi.middleware.cors import CORSMiddleware
from app.models.product import Product
from app.models.category import Category
from app.models.cart import CartItem
from app.models.order import Order, OrderItem
from app.routes import auth, products, categories, cart, orders
from sqlmodel import SQLModel
import os
from fastapi.staticfiles import StaticFiles
app = FastAPI(title="E-commerce API")

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,  # Permitimos estos orígenes
    allow_credentials=True,  # Permitimos el envío de cookies/tokens
    # Permitimos todos los métodos (GET, POST, PUT, DELETE, OPTIONS)
    allow_methods=["*"],
    allow_headers=["*"],  # Permitimos todos los encabezados
)

os.makedirs("static/images", exist_ok=True)

app.mount("/static", StaticFiles(directory="static"), name="static")

# Incluimos el router que creamos en auth.py
app.include_router(auth.router, prefix="/auth", tags=["Autenticación"])
app.include_router(products.router, prefix="/products", tags=["Productos"])
app.include_router(categories.router, prefix="/categories",
                   tags=["Categorías"])
app.include_router(cart.router, prefix="/cart", tags=["Carrito de Compras"])
app.include_router(orders.router, prefix="/orders", tags=["Órdenes"])


@app.on_event("startup")
def on_startup():
    SQLModel.metadata.create_all(engine)


@app.get("/")
def read_root():
    return {"mensaje": "¡Backend funcionando con arquitectura modular!"}
