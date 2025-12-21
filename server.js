import express from "express";
import dotenv from "dotenv";
import connectDB from "./Config/database.js";
import eventRoutes from "./Routes/eventRoutes.js";
import registrationRoutes from "./Routes/registrationRoutes.js";
import authRoutes from "./Routes/authRoutes.js"


dotenv.config();
connectDB();
const app = express();
const PORT = process.env.PORT;


app.use(express.json());
app.use("/api", authRoutes );
app.use('/api', eventRoutes);
app.use('/api', registrationRoutes);

app.get("/", (req, res) => {
    res.send();
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
