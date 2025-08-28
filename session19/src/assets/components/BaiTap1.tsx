import React, { useMemo, useState } from "react";

type Item = {
    id: number;
    name: string;
    price: number;
    quantity: number;
};

export default function BaiTap1() {
    const [cartItems, setCartItems] = useState<Item[]>([
        { id: 1, name: "Sản phẩm A", price: 100000, quantity: 2 },
        { id: 2, name: "Sản phẩm B", price: 100000, quantity: 3 },
    ]);


    const total = useMemo(() => {
        console.log("👉 Tính lại giá trị đơn hàng");
        return cartItems.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        );
    }, [cartItems]);

    return (
        <div>
            <h2>🛒 Giỏ hàng</h2>
            <ul>
                {cartItems.map((item) => (
                    <li key={item.id}>
                        {item.name} — {item.price.toLocaleString()}đ × {item.quantity}
                    </li>
                ))}
            </ul>
            <h3>👉 Tổng cộng: {total.toLocaleString()}đ</h3>
        </div>
    );
}
