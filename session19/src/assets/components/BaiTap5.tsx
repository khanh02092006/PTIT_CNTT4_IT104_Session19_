import React, { useState } from "react";

export default function BaiTap5() {

    const quotes = [
        "Học, học nữa, học mãi.",
        "Thất bại là mẹ thành công.",
        "Không thể làm gì được.",
        "Kiến trúc tha dài đầy đủ.",
        "Muốn đi nhanh hãy đi một mình, muốn đi xa hãy đi cùng nhau."
    ];


    const [quote, setQuote] = useState<string>("Nhấn nút để nhận câu nói!");


    const getRandomQuote = () => {
        const randomIndex = Math.floor(Math.random() * quotes.length);
        setQuote(quotes[randomIndex]);
    };

    return (
        <div style={{ textAlign: "center", marginTop: "30px" }}>
            <h2> Câu nói truyền cảm hứng hôm nay:</h2>
            <p style={{ fontStyle: "italic" }}>{quote}</p>
            <button onClick={getRandomQuote}>Nhận câu nói mới</button>
        </div>
    );
}
