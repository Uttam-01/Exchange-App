
import sqlite3 from 'sqlite3';
import { Database } from 'sqlite3';

const db = new sqlite3.Database('./exchange.db', (err) => {
    if (err) {
        console.error('Could not connect to database', err);
    } else {
        console.log('Connected to SQLite database');
        initializeSchema();
    }
});

function initializeSchema() {
    db.serialize(() => {
        // Users Table
        db.run(`CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY,
            username TEXT UNIQUE,
            password TEXT,
            balance REAL DEFAULT 0
        )`);

        // Assets Table (Portfolio)
        db.run(`CREATE TABLE IF NOT EXISTS assets (
            user_id INTEGER,
            symbol TEXT,
            quantity INTEGER,
            PRIMARY KEY (user_id, symbol),
            FOREIGN KEY(user_id) REFERENCES users(id)
        )`);

        // Market State (for Initial Price)
        db.run(`CREATE TABLE IF NOT EXISTS market_state (
            symbol TEXT PRIMARY KEY,
            last_price REAL
        )`);

        // Seed Initial Data (if empty)
        db.get("SELECT count(*) as count FROM users", (err, row: any) => {
            if (row && row.count === 0) {
                console.log("Seeding Database...");
                // Initial Market Price Only
                db.run("INSERT INTO market_state (symbol, last_price) VALUES ('AAPL', 150.00)");
            }
        });
    });
}

export const DB = {
    get: (sql: string, params: any[] = []) => {
        return new Promise<any>((resolve, reject) => {
            db.get(sql, params, (err, row) => {
                if (err) reject(err);
                else resolve(row);
            });
        });
    },
    all: (sql: string, params: any[] = []) => {
        return new Promise<any[]>((resolve, reject) => {
            db.all(sql, params, (err, rows) => {
                if (err) reject(err);
                else resolve(rows);
            });
        });
    },
    run: (sql: string, params: any[] = []) => {
        return new Promise<void>((resolve, reject) => {
            db.run(sql, params, function (err) {
                if (err) reject(err);
                else resolve();
            });
        });
    }
};
