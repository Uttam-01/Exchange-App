"use client";
import { useState } from "react";
import { api } from "@/utils/api";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await api.post("/auth/login", { username, password });
            if (res.token) {
                localStorage.setItem("token", res.token);
                router.push("/trade");
            } else {
                alert("Login failed: " + res.message);
            }
        } catch (err) {
            alert("Login error");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-neutral-950 text-white">
            <div className="bg-neutral-900 p-8 rounded-2xl shadow-xl w-full max-w-md border border-neutral-800">
                <h2 className="text-3xl font-bold mb-6 text-center">Log In</h2>
                <form onSubmit={handleLogin} className="flex flex-col gap-4">
                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="p-3 rounded bg-neutral-800 border border-neutral-700 focus:border-blue-500 outline-none transition-colors"
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="p-3 rounded bg-neutral-800 border border-neutral-700 focus:border-blue-500 outline-none transition-colors"
                    />
                    <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded font-bold transition-colors">
                        Log In
                    </button>
                </form>
                <p className="mt-4 text-center text-neutral-400">
                    Don't have an account? <Link href="/auth/register" className="text-blue-400 hover:underline">Sign up</Link>
                </p>
            </div>
        </div>
    );
}
