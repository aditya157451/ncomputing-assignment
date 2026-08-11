from decimal import Decimal

from pydantic import BaseModel, Field


class ProductCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=150)
    description: str
    price: Decimal = Field(..., gt=0)
    stock: int = Field(..., ge=0)
    image_url: str | None = None


class ProductUpdate(BaseModel):
    name: str = Field(..., min_length=1, max_length=150)
    description: str
    price: Decimal = Field(..., gt=0)
    stock: int = Field(..., ge=0)
    image_url: str | None = None