"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const orderController_js_1 = require("../controllers/orderController.js");
const router = (0, express_1.Router)();
router.post('/', orderController_js_1.OrderController.placeOrder);
exports.default = router;
