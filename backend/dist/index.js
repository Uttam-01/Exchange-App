"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const body_parser_1 = __importDefault(require("body-parser"));
const authRoutes_js_1 = __importDefault(require("./routes/authRoutes.js"));
const orderRoutes_js_1 = __importDefault(require("./routes/orderRoutes.js"));
const app = (0, express_1.default)();
const PORT = 3001;
app.use((0, cors_1.default)());
app.use(body_parser_1.default.json());
// Routes
app.use('/auth', authRoutes_js_1.default);
app.use('/order', orderRoutes_js_1.default);
app.get("/", (req, res) => {
    res.send("Nexus Exchange Backend Running Professional Mode");
});
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
