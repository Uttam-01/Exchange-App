"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EngineService = void 0;
const net_1 = __importDefault(require("net"));
const ENGINE_HOST = 'localhost';
const ENGINE_PORT = 8080;
exports.EngineService = {
    sendOrder: (order) => {
        return new Promise((resolve, reject) => {
            const client = new net_1.default.Socket();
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
