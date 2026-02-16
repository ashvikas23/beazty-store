from fastapi import FastAPI, Request, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Optional
from pydantic import BaseModel
from uuid import uuid4

# ================= CONFIG =================
ADMIN_KEY = "b3azty-admin-2026"

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ================= MODELS =================
class Product(BaseModel):
    id: str
    name: str
    description: str
    price: str
    images: List[str]
    buy_link: str
    video_url: Optional[str] = None

class ProductCreate(BaseModel):
    name: str
    description: str
    price: str
    images: List[str]
    buy_link: str
    video_url: Optional[str] = None

# ================= DATA =================
products: List[Product] = []

# ================= ROUTES =================
@app.get("/")
def root():
    return {"status": "backend working"}

@app.get("/api/products")
def get_products():
    return products

@app.post("/api/admin/products", response_model=Product)
def add_product(
    product: ProductCreate,
    x_admin_key: str = Header(None)
):
    if x_admin_key != ADMIN_KEY:
        raise HTTPException(status_code=403, detail="Forbidden")

    new_product = Product(
        id=str(uuid4()),
        **product.dict()
    )
    products.append(new_product)
    return new_product

@app.delete("/api/admin/products/{product_id}")
def delete_product(product_id: str, x_admin_key: str = Header(None)):
    if x_admin_key != ADMIN_KEY:
        raise HTTPException(status_code=403, detail="Forbidden")

    global products
    products = [p for p in products if p.id != product_id]
    return {"status": "deleted"}