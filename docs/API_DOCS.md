cat << 'EOF' > docs/API_DOCS.md
# Tai Lieu API - QUAN-LY-QUAN-TRA-SUA-3TMAL

## 1. Danh sach san pham & topping
- `GET /api/products`: Lay danh sach do uong (co the loc theo `category`).
- `GET /api/toppings`: Lay danh sach topping dang kinh doanh.

## 2. Don hang
- `POST /api/orders`: Tao don hang moi va tinh tong tien theo size, topping va so luong.
- `GET /api/orders`: Lay danh sach don hang cho trang quan ly.
- `PATCH /api/orders/<id>/status`: Cap nhat trang thai don hang (`pending`, `preparing`, `completed`, `cancelled`).
EOF