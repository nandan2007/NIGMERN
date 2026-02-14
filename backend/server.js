import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import adminRoute from "./routes/adminRoute.js";
import customerRoute from "./routes/customerRoutes.js";
import connectDB from "./config/db.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/admin", adminRoute);
app.use("/customer", customerRoute);

const PORT = process.env.PORT || 5000;
app.get("/", (req, res) => {
    res.send("Server working");
});

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
