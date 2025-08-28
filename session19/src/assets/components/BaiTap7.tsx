import React, { useRef } from "react";

export default function BaiTap7() {
    // Tham chiếu tới phần "mục tiêu" cần cuộn tới
    const targetRef = useRef<HTMLDivElement>(null);

    // Hàm cuộn mượt tới mục tiêu
    const handleScroll = () => {
        // log để thấy luồng chạy
        console.log("👉 Scroll tới section:", targetRef.current);
        targetRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    return (
        <div>
            {/* Phần đầu trang */}
            <header style={{ textAlign: "center", padding: 24 }}>
                <h1>🧭 Cuộn tới nội dung</h1>
                <button onClick={handleScroll}>Đi tới phần nội dung</button>
            </header>

            {/* Nội dung giả lập phía trên để tạo khoảng cuộn */}
            <section aria-label="filler-top">
                {Array.from({ length: 12 }).map((_, i) => (
                    <p key={i}>
                        Đây là đoạn văn số {i + 1} dùng để tạo chiều dài trang… Bạn có thể
                        thêm nhiều đoạn như thế này để thử cuộn trang.
                    </p>
                ))}
            </section>

            {/* ===== MỤC TIÊU: sẽ cuộn tới đây ===== */}
            <section
                ref={targetRef}
                aria-label="target-section"
                style={{
                    border: "2px dashed #999",
                    padding: 16,
                    margin: "24px 0",
                    textAlign: "center",
                }}
            >
                <h2>🎯 Đây là mục tiêu</h2>
                <p>Bạn vừa cuộn tới đúng vị trí cần xem.</p>
            </section>

            {/* Nội dung giả lập phía dưới */}
            <section aria-label="filler-bottom">
                {Array.from({ length: 8 }).map((_, i) => (
                    <p key={i}>
                        Nội dung phía dưới (đoạn {i + 1})… Dùng để bạn thử cuộn lên/xuống.
                    </p>
                ))}
            </section>
        </div>
    );
}
