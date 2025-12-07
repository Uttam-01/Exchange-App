import net from 'net';

const ENGINE_HOST = 'localhost';
const ENGINE_PORT = 8080;

export const EngineService = {
    sendOrder: (order: any): Promise<string> => {
        return new Promise((resolve, reject) => {
            const client = new net.Socket();

            client.connect(ENGINE_PORT, ENGINE_HOST, () => {
                client.write(JSON.stringify(order));
            });

            client.on('data', (data) => {
                client.destroy();
                resolve(data.toString());
            });

            client.on('error', (err) => {
                reject(err);
            });
        });
    }
};
