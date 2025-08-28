import React, { useEffect, useRef, useState } from "react";

export default function BaiTap3() {
    // State cho ô nhập
    const [text, setText] = useState("");

    // Ref đếm số lần render (không gây re-render khi thay đổi)
    const renderCount = useRef(0);


    useEffect(() => {
        renderCount.current += 1;
        console.log("Render lần:", renderCount.current);
    });

    return (
        <div>
            <h2>🧮 Component Render Counter</h2>

            <label htmlFor="rc-input">Input: </label>
            <input
                id="rc-input"
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Nhập gì đó..."
            />

            <p>Component đã render: {renderCount.current} lần</p>
        </div>
    );
}
