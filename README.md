# NComputing Ordering Platform

A full-stack product ordering platform developed as part of the NComputing assignment.

The application allows customers to browse products, add products to a shopping cart, complete checkout, and place orders.

It also includes an admin panel for managing products and viewing customer orders.

---

## 🚀 Features

### Customer Features

- View available NComputing products
- Product details and pricing
- Check product stock
- Add products to cart
- Increase/decrease cart quantity
- Remove products from cart
- View cart total
- Checkout form
- Place orders
- Order success confirmation

### Admin Features

- Admin login
- Protected admin routes
- Admin logout
- View all customer orders
- View order information
- View ordered products
- View total orders
- View total revenue
- Add products
- Edit products
- Delete products
- Manage product price
- Manage product stock
- Optional product image URL

---

## 🏗️ Project Architecture

```text
NComputing Ordering Platform
│
├── frontend
│   ├── React
│   ├── React Router
│   ├── Context API
│   ├── CSS
│   └── Vite
│
└── backend
    ├── FastAPI
    ├── SQLAlchemy
    ├── PostgreSQL
    └── REST APIs

🛠️ Technology Stack
Frontend
React.js
React Router
JavaScript
CSS
Context API
Vite
Backend
Python
FastAPI
SQLAlchemy
Pydantic
Uvicorn
Database
PostgreSQL
Development Tools
VS Code
Git
GitHub
Postman
PowerShell
📁 Project Structure
ncomputing-assignment/
│
├── frontend/
│   │
│   ├── src/
│   │   ├── assets/
│   │   │
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── CartContext.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── Cart.jsx
│   │   ├── Cart.css
│   │   ├── Checkout.jsx
│   │   ├── OrderSuccess.jsx
│   │   │
│   │   ├── AdminLogin.jsx
│   │   ├── AdminOrders.jsx
│   │   ├── AdminProducts.jsx
│   │   ├── ProtectedAdminRoute.jsx
│   │   │
│   │   ├── api.js
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   │
│   ├── app/
│   │   ├── models/
│   │   │   ├── product.py
│   │   │   ├── order.py
│   │   │   └── __init__.py
│   │   │
│   │   ├── routers/
│   │   │   ├── products.py
│   │   │   ├── orders.py
│   │   │   └── __init__.py
│   │   │
│   │   ├── schemas/
│   │   ├── database.py
│   │   └── main.py
│   │
│   ├── requirements.txt
│   └── .env
│
└── README.md
🔄 Application Flow
Customer Flow
Home Page
    ↓
Products
    ↓
Add to Cart
    ↓
Cart
    ↓
Checkout
    ↓
Enter Customer Details
    ↓
Place Order
    ↓
Backend API
    ↓
PostgreSQL
    ↓
Order Success
Admin Flow
Admin Login
    ↓
Authentication
    ↓
Protected Admin Route
    ↓
Admin Dashboard
    ↓
 ┌───────────────┐
 │               │
Orders        Products
 │               │
View Orders   Add Product
              Edit Product
              Delete Product
              Manage Stock
🔐 Admin Authentication

The application contains a protected admin section.

Admin routes include:

/admin/login
/admin/orders
/admin/products

Unauthenticated users are redirected to:

/admin/login

After successful login, the admin can access the protected pages.

Logout removes the stored authentication state and redirects the admin back to the login page.

Note: The current authentication implementation is suitable for the assignment/demo. A production system should use secure server-side authentication such as JWT/session-based authentication with hashed passwords and role-based authorization.

🛒 Cart Management

The shopping cart is managed using React Context API.

The cart supports:

Add product
Remove product
Increase quantity
Decrease quantity
Calculate subtotal
Calculate total items
Display cart count

Example:

Product Price: ₹12,999
Quantity: 2

Subtotal:
₹25,998

📦 Order Management

When a customer places an order, the backend stores:

Order
id
customer_name
email
phone
address
city
state
pincode
total_amount
created_at
Order Item
id
order_id
product_id
quantity
price
subtotal

This creates a relationship between an order and its products.

🗄️ Database

PostgreSQL is used as the database.

Main tables:

products
orders
order_items
Products

Stores:

id
name
description
price
stock
image_url
Orders

Stores customer and order information.

Order Items

Stores individual products belonging to an order.

Relationship:

orders
   │
   └── order_items
           │
           └── products
🔌 API Endpoints
Products
Get Products
GET /api/products/

Returns available products.

Create Product
POST /api/products/
Update Product
PUT /api/products/{id}
Delete Product
DELETE /api/products/{id}
Orders
Get Orders
GET /api/orders/

Returns customer orders for the admin panel.

Create Order
POST /api/orders/

Creates a new customer order.

⚙️ Installation
1. Clone the repository
git clone <your-github-repository-url>
cd ncomputing-assignment
Backend Setup

Go to the backend:

cd backend

Create virtual environment:

python -m venv venv

Activate it on Windows:

venv\Scripts\activate

Install dependencies:

pip install -r requirements.txt

Create a .env file:

DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/ncomputing

Start FastAPI:

uvicorn app.main:app --reload

Backend will run at:

http://127.0.0.1:8000

FastAPI documentation:

http://127.0.0.1:8000/docs
Frontend Setup

Open another terminal:

cd frontend

Install dependencies:

npm install

Start development server:

npm run dev

Frontend:

http://localhost:5173
🧪 Testing

The complete customer flow was tested:

Products
   ↓
Add to Cart
   ↓
Cart
   ↓
Checkout
   ↓
Place Order
   ↓
Order stored in PostgreSQL

Example database verification:

SELECT * FROM orders;

SELECT * FROM order_items;

SELECT id, name, stock
FROM products;

Example:

Order #1
Customer: Aditya Kumar
Product: RX-RDP+
Quantity: 1
Total: ₹12,999
👨‍💻 Admin Credentials

For the assignment/demo environment:

Username:
admin

Password:
Admin@12345

Do not use these credentials in a real production application.

🎯 Future Improvements

Possible production-level improvements:

JWT authentication
Password hashing
Role-based access control
Admin dashboard analytics
Order status management
Payment gateway integration
Email order confirmation
Product search
Product filtering
Pagination
Image upload
Better form validation
Automated tests
Docker deployment
CI/CD pipeline
📌 Key Learning Outcomes

This project demonstrates experience with:

React component architecture
React Router
Context API
REST API integration
FastAPI
SQLAlchemy ORM
PostgreSQL
CRUD operations
Authentication and protected routes
Shopping cart implementation
Order processing
Database relationships
Form handling
Error handling
Loading states
Full-stack application development