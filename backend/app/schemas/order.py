from decimal import Decimal

from pydantic import BaseModel, EmailStr


class OrderItemCreate(BaseModel):
    product_id: int
    quantity: int


class OrderCreate(BaseModel):
    customer_name: str
    email: EmailStr
    phone: str

    address: str
    city: str
    state: str
    pincode: str

    items: list[OrderItemCreate]