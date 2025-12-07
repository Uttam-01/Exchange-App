const API_URL = "http://localhost:3001";

export const api = {
    async post(endpoint: string, data: any, token?: string) {
        const headers: any = {
            "Content-Type": "application/json",
        };
        if (token) {
            headers["Authorization"] = `Bearer ${token}`;
        }
        const res = await fetch(`${API_URL}${endpoint}`, {
            method: "POST",
            headers,
            body: JSON.stringify(data),
        });
        return res.json();
    },
    async get(endpoint: string, token?: string) {
        const headers: any = {
            "Content-Type": "application/json",
        };
        if (token) {
            headers["Authorization"] = `Bearer ${token}`;
        }
        const res = await fetch(`${API_URL}${endpoint}`, {
            headers
        });
        return res.json();
    }
};
