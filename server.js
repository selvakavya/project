import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import connectDB from "./config/db.js";
import simulateRoutes from "./routes/simulate.js";
import scenarioRoutes from "./routes/scenarios.js";
import reportRoutes from "./routes/report.js";

const app = express();
connectDB();

app.use(cors());
app.use(bodyParser.json());

app.use("/simulate", simulateRoutes);
app.use("/scenarios", scenarioRoutes);
app.use("/report", reportRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
