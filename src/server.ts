import express from "express";
import cors from "cors";
import productRoutes from "./routes/product.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use("/products", productRoutes);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
