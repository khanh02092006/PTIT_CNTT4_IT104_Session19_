import React, { useState, type ChangeEvent } from "react";

export default function BaiTap4() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [error, setError] = useState<{ name?: string; email?: string }>({});
    const [message, setMessage] = useState("");

    const validateField = (field: "name" | "email", value: string) => {
        if (!value.trim()) return "bắt buộc điền";
        if (field === "email" && !/^[\w.-]+@[\w.-]+\.[a-zA-Z]{2,}$/.test(value)) {
            return "email không hợp lệ";
        }
        return "";
    };

    const handleNameChange = (e: ChangeEvent<HTMLInputElement>) => {
        const v = e.target.value;
        setName(v);
        setError(prev => ({ ...prev, name: validateField("name", v) }));
    };

    const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
        const v = e.target.value;
        setEmail(v);

        setError(prev => ({ ...prev, email: validateField("email", v) }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const nameErr = validateField("name", name);
        const emailErr = validateField("email", email);


        setError({ name: nameErr, email: emailErr });

        if (!nameErr && !emailErr) setMessage("Gửi thành công!");
        else setMessage("");
    };

    const hasErrors =
        !name.trim() || !email.trim() || !!error.name || !!error.email;

    return (
        <div>
            <h2>Form đăng ký</h2>
            <form onSubmit={handleSubmit}>
                <label>Họ và tên</label>
                <input
                    type="text"
                    value={name}
                    placeholder="nhập vào"
                    onChange={handleNameChange}
                />
                {error.name && <p>{error.name}</p>}

                <br />

                <label>Email</label>
                <input
                    type="text"
                    value={email}
                    placeholder="nhập email"
                    onChange={handleEmailChange}
                />
                {error.email && <p>{error.email}</p>}

                <br />
                <button type="submit" disabled={hasErrors}>
                    gửi
                </button>
            </form>

            {message && <p>{message}</p>}
        </div>
    );
}
