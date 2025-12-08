import net from 'net';

const ENGINE_HOST = 'localhost';
const ENGINE_PORT = 8080;

export const EngineService = {
    sendOrder: (order: any): Promise<string> => {
        return new Promise((resolve, reject) => {
            const client = new net.Socket();

            // Format: ORDER|id|symbol|side|qty|price
            const message = `ORDER|${order.id}|${order.symbol}|${order.side}|${order.quantity}|${order.price}`;

            client.connect(ENGINE_PORT, ENGINE_HOST, () => {
                client.write(message);
            });

            client.on('data', (data) => {
                client.destroy();
                resolve(data.toString());
            });

            client.on('error', (err) => {
                // If engine is offline, reject so controller knows
                reject(err);
            });
        });
    }
};
