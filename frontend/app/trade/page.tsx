"use client";
import { useState, useEffect } from "react";
import { api } from "@/utils/api";
import { useRouter } from "next/navigation";

export default function Trade() {
    const [token, setToken] = useState<string | null>(null);
    const router = useRouter();
    const [symbol, setSymbol] = useState("AAPL");
    const [price, setPrice] = useState("");
    const [quantity, setQuantity] = useState("");
    const [side, setSide] = useState<"BUY" | "SELL">("BUY");
    const [logs, setLogs] = useState<string[]>([]);

    useEffect(() => {
        const t = localStorage.getItem("token");
        if (!t) {
            router.push("/auth/login");
        } else {
            setToken(t);
        }
    }, [router]);

    const placeOrder = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!token) return;

        try {
            const order = {
                id: Date.now(), // Client side ID for demo
                userId: 1, // Mock user ID, normally from token
                symbol,
                price: parseFloat(price),
                quantity: parseFloat(quantity),
                side: side === "BUY" ? 0 : 1, // 0 for BUY, 1 for SELL (matching C++ enum)
                type: 0 // LIMIT
            };

            setLogs(prev => [`Sending ${side} ${quantity} @ ${price}...`, ...prev]);

            const res = await api.post("/order", order, token);
            setLogs(prev => [`Response: ${JSON.stringify(res)}`, ...prev]);

        } catch (err) {
            setLogs(prev => [`Error: Failed to place order`, ...prev]);
        }
    };

    if (!token) return null;

    return (
        <div className="min-h-screen bg-neutral-950 text-white p-8">
            <header className="flex justify-between items-center mb-8 pb-4 border-b border-neutral-800">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">Nexus Trader</h1>
                <button
                    onClick={() => { localStorage.removeItem("token"); router.push("/"); }}
                    className="text-sm text-neutral-400 hover:text-white"
                >
                    Logout
                </button>
            </header>

            <main className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {/* Order Form */}
                <div className="bg-neutral-900 p-6 rounded-xl border border-neutral-800">
                    <h2 className="text-xl font-semibold mb-4">Place Order</h2>
                    <form onSubmit={placeOrder} className="flex flex-col gap-4">
                        <div>
                            <label className="block text-sm text-neutral-400 mb-1">Symbol</label>
                            <input
                                type="text" value={symbol} onChange={e => setSymbol(e.target.value)}
                                className="w-full p-2 rounded bg-neutral-800 border border-neutral-700 focus:border-blue-500 outline-none"
                            />
                        </div>
                        <div className="flex gap-2 bg-neutral-800 p-1 rounded">
                            <button
                                type="button"
                                className={`flex-1 p-2 rounded transition-colors ${side === "BUY" ? "bg-green-600 text-white" : "text-neutral-400 hover:text-white"}`}
                                onClick={() => setSide("BUY")}
                            >
                                Buy
                            </button>
                            <button
                                type="button"
                                className={`flex-1 p-2 rounded transition-colors ${side === "SELL" ? "bg-red-600 text-white" : "text-neutral-400 hover:text-white"}`}
                                onClick={() => setSide("SELL")}
                            >
                                Sell
                            </button>
                        </div>
                        <div>
                            <label className="block text-sm text-neutral-400 mb-1">Price</label>
                            <input
                                type="number" value={price} onChange={e => setPrice(e.target.value)}
                                className="w-full p-2 rounded bg-neutral-800 border border-neutral-700 focus:border-blue-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm text-neutral-400 mb-1">Quantity</label>
                            <input
                                type="number" value={quantity} onChange={e => setQuantity(e.target.value)}
                                className="w-full p-2 rounded bg-neutral-800 border border-neutral-700 focus:border-blue-500 outline-none"
                            />
                        </div>
                        <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded font-bold mt-2">
                            Submit Order
                        </button>
                    </form>
                </div>

                {/* Order Book / Logs */}
                <div className="col-span-1 md:col-span-2 flex flex-col gap-6">
                    <div className="bg-neutral-900 p-6 rounded-xl border border-neutral-800 min-h-[300px]">
                        <h2 className="text-xl font-semibold mb-4">Activity Log</h2>
                        <div className="bg-neutral-950 p-4 rounded h-64 overflow-y-auto font-mono text-sm border border-neutral-800">
                            {logs.map((log, i) => (
                                <div key={i} className="mb-1 border-b border-neutral-900 pb-1 last:border-0">{log}</div>
                            ))}
                            {logs.length === 0 && <span className="text-neutral-600">No activity yet...</span>}
                        </div>
                    </div>

                    {/* Placeholder Graph */}
                    <div className="bg-neutral-900 p-6 rounded-xl border border-neutral-800 flex items-center justify-center h-48 text-neutral-600">
                        Chart Visualization Placeholder
                    </div>
                </div>
            </main>
        </div>
    );
}
