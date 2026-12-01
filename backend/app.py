cat << 'EOF' > backend/app.py
from flask import Flask, jsonify, request

app = Flask(__name__)

PRODUCTS = [
    {"id": 1, "name": "Tra Sua Tran Chau Duong Den", "category": "Tra Sua", "base_price": 28000},
    {"id": 2, "name": "Hong Tra Sua", "category": "Tra Sua", "base_price": 25000},
    {"id": 3, "name": "Tra Dao Cam Sa", "category": "Tra Trai Cay", "base_price": 30000},
]

TOPPINGS = [
    {"id": 1, "name": "Tran Chau Den", "price": 5000},
    {"id": 2, "name": "Pudding Trung", "price": 7000},
    {"id": 3, "name": "Thach Pho Mai", "price": 8000},
]

SIZE_EXTRA = {"M": 0, "L": 5000}


def calculate_item_price(product, size="M", topping_ids=None, quantity=1):
    size_upper = (size or "M").upper()
    extra_size = SIZE_EXTRA.get(size_upper, 0)
    topping_map = {t["id"]: t["price"] for t in TOPPINGS}
    topping_total = sum(topping_map.get(tid, 0) for tid in (topping_ids or []))
    unit_price = product["base_price"] + extra_size + topping_total
    return unit_price * max(1, int(quantity))


@app.route("/api/health")
def health():
    return jsonify({"status": "ok", "project": "QUAN-LY-QUAN-TRA-SUA-3TMAL"})


@app.route("/api/products")
def get_products():
    category = request.args.get("category")
    if category:
        filtered = [p for p in PRODUCTS if p["category"].lower() == category.lower()]
        return jsonify(filtered)
    return jsonify(PRODUCTS)


@app.route("/api/toppings")
def get_toppings():
    return jsonify(TOPPINGS)


@app.route("/api/calculate-price", methods=["POST"])
def calc_price():
    data = request.get_json(silent=True) or {}
    product_id = data.get("product_id")
    product = next((p for p in PRODUCTS if p["id"] == product_id), None)
    if not product:
        return jsonify({"error": "Khong tim thay san pham"}), 404

    total = calculate_item_price(
        product=product,
        size=data.get("size", "M"),
        topping_ids=data.get("topping_ids", []),
        quantity=data.get("quantity", 1),
    )
    return jsonify({"product_id": product_id, "total_price": total})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
EOF