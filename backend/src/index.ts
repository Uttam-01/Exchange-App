import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import authRoutes from './routes/authRoutes.js';
import orderRoutes from './routes/orderRoutes.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(bodyParser.json());

// Routes
app.use('/auth', authRoutes);
app.use('/order', orderRoutes);

app.get("/", (req, res) => {
    res.send("Nexus Exchange Backend Running Professional Mode");
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
