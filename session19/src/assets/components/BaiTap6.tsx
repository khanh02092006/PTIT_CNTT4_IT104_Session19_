import React, { useEffect, useState } from "react";

export default function BaiTap6() {
    // Lưu phím và thời điểm nhấn gần nhất
    const [lastKey, setLastKey] = useState<string>("");
    const [lastTime, setLastTime] = useState<string>("");

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            console.log("👉 Bạn vừa nhấn phím:", e.key);
            setLastKey(e.key);
            setLastTime(new Date().toLocaleTimeString());
        };

        window.addEventListener("keydown", handleKeyDown);
        // Dọn dẹp khi unmount
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    return (
        <div style={{ textAlign: "center", marginTop: 40 }}>
            <h2>⌨️ Phím bạn vừa nhấn:</h2>
            <div
                style={{
                    border: "2px dashed #000",
                    display: "inline-block",
                    padding: "20px 40px",
                    marginTop: 16,
                    fontSize: 48,
                    fontWeight: "bold",
                }}
            >
                {lastKey ? `[ ${lastKey.toUpperCase()} ]` : "Chưa có phím nào"}
            </div>

            {lastTime && <p>⏰ Thời gian: {lastTime}</p>}
        </div>
    );
}
