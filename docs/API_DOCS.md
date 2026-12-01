cat << 'EOF' > docs/database.sql
-- Database schema cho du an QUAN-LY-QUAN-TRA-SUA-3TMAL

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    role ENUM('customer', 'staff', 'admin') DEFAULT 'customer',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    category VARCHAR(50) NOT NULL,
    base_price DECIMAL(10, 2) NOT NULL,
    is_available BOOLEAN DEFAULT TRUE
);

CREATE TABLE toppings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(80) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    is_available BOOLEAN DEFAULT TRUE
);

CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    status ENUM('pending', 'preparing', 'completed', 'cancelled') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE order_details (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    size ENUM('M', 'L') DEFAULT 'M',
    sugar_level VARCHAR(20) DEFAULT '100%',
    ice_level VARCHAR(20) DEFAULT '100%',
    quantity INT NOT NULL DEFAULT 1,
    subtotal DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
);

INSERT INTO products (name, category, base_price) VALUES
('Tra Sua Tran Chau Duong Den', 'Tra Sua', 28000),
('Hong Tra Sua', 'Tra Sua', 25000),
('Tra Dao Cam Sa', 'Tra Trai Cay', 30000);

INSERT INTO toppings (name, price) VALUES
('Tran Chau Den', 5000),
('Pudding Trung', 7000),
('Thach Pho Mai', 8000);

cat << 'EOF' > docs/API_DOCS.md
# Tai Lieu API - QUAN-LY-QUAN-TRA-SUA-3TMAL

## 1. Danh sach san pham & topping
- `GET /api/products`: Lay danh sach do uong (co the loc theo `category`).
- `GET /api/toppings`: Lay danh sach topping dang kinh doanh.

## 2. Don hang
- `POST /api/orders`: Tao don hang moi va tinh tong tien theo size, topping va so luong.
- `GET /api/orders`: Lay danh sach don hang cho trang quan ly.
- `PATCH /api/orders/<id>/status`: Cap nhat trang thai don hang (`pending`, `preparing`, `completed`, `cancelled`).
