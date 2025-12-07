export interface User {
    id: number;
    username: string;
    password: string;
    balance: number;
    portfolio: {
        [symbol: string]: number;
    };
}

export interface Order {
    id: number;
    userId: number;
    symbol: string;
    price: number;
    quantity: number;
    side: 0 | 1; // 0 = BUY, 1 = SELL
    type: 0 | 1; // 0 = LIMIT, 1 = MARKET
}
