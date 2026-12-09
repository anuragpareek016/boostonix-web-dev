// /src/pages/AdminLogin.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminUser } from "../data/adminCredentials";
import { useAdmin } from "../context/AdminContext"; // <-- Import the context


export default function AdminLogin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { setIsAdmin } = useAdmin(); // <-- Use context setter
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        if (adminUser.email && adminUser.password && email === adminUser.email && password === adminUser.password) {
            localStorage.setItem("isAdmin", "true");
            setIsAdmin(true); // <-- Set context, not localStorage
            navigate("/admin/blogs");
        } else {
            alert("Invalid credentials ❌");
        }
    };

    return (
        <main className="min-h-screen bg-[#0d0d0d]/1 text-white flex items-center justify-center font-poppins">
            <form
                onSubmit={handleLogin}
                className="bg-black/40 border border-primary/30 p-8 rounded-xl space-y-6 max-w-md w-full shadow-lg"
            >
                <h1 className="glow-cursor text-3xl font-bold text-center text-primary drop-shadow-[0_0_20px_#00FF88]">
                    Admin Login
                </h1>
                <input
                    type="email"
                    placeholder="Email"
                    className="form-input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    className="form-input"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <button
                    type="submit"
                    className="glow-cursor w-full bg-primary text-dark font-bold py-3 rounded-lg shadow-md transition-all
               hover:shadow-[0_0_20px_#00FF88] hover:brightness-110"
                >
                    Login
                </button>
            </form>
        </main>
    );
}