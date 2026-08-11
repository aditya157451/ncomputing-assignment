from decimal import Decimal

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.product import Product
from app.models.order import Order, OrderItem
from app.schemas.order import OrderCreate

from fastapi import Depends

from app.auth import get_current_admin


router = APIRouter(
    prefix="/api/orders",
    tags=["Orders"]
)


@router.post("/")
def create_order(
    order_data: OrderCreate,
    db: Session = Depends(get_db)
):
    if not order_data.items:
        raise HTTPException(
            status_code=400,
            detail="Cart is empty"
        )

    total_amount = Decimal("0.00")
    order_items = []

    for item in order_data.items:

        product = (
            db.query(Product)
            .filter(Product.id == item.product_id)
            .first()
        )

        if not product:
            raise HTTPException(
                status_code=404,
                detail=f"Product {item.product_id} not found"
            )

        if item.quantity <= 0:
            raise HTTPException(
                status_code=400,
                detail="Quantity must be greater than zero"
            )

        if product.stock < item.quantity:
            raise HTTPException(
                status_code=400,
                detail=f"Not enough stock for {product.name}"
            )

        price = Decimal(str(product.price))

        subtotal = price * item.quantity

        total_amount += subtotal

        order_items.append({
            "product": product,
            "quantity": item.quantity,
            "price": price,
            "subtotal": subtotal
        })

    order = Order(
        customer_name=order_data.customer_name,
        email=order_data.email,
        phone=order_data.phone,
        address=order_data.address,
        city=order_data.city,
        state=order_data.state,
        pincode=order_data.pincode,
        total_amount=total_amount
    )

    db.add(order)
    db.flush()

    for item in order_items:

        product = item["product"]

        order_item = OrderItem(
            order_id=order.id,
            product_id=product.id,
            quantity=item["quantity"],
            price=item["price"],
            subtotal=item["subtotal"]
        )

        db.add(order_item)

        product.stock -= item["quantity"]

    db.commit()
    db.refresh(order)

    return {
        "message": "Order created successfully",
        "order_id": order.id,
        "total_amount": float(order.total_amount)
    }
@router.get("/")
def get_orders(db: Session = Depends(get_db)):
    orders = (
        db.query(Order)
        .order_by(Order.created_at.desc())
        .all()
    )

    result = []

    for order in orders:
        items = []

        for item in order.items:
            items.append({
                "id": item.id,
                "product_id": item.product_id,
                "quantity": item.quantity,
                "price": float(item.price),
                "subtotal": float(item.subtotal),
            })

        result.append({
            "id": order.id,
            "customer_name": order.customer_name,
            "email": order.email,
            "phone": order.phone,
            "address": order.address,
            "city": order.city,
            "state": order.state,
            "pincode": order.pincode,
            "total_amount": float(order.total_amount),
            "created_at": order.created_at,
            "items": items,
        })

    return result

@router.get("/")
def get_orders(
    db: Session = Depends(get_db),
    admin=Depends(get_current_admin),
):
    return db.query(Order).all()