import express from "express";
import cors from "cors";

import healthRouter from "./routes/health.js";
import applicationRouter from "./routes/application.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/health", healthRouter);
app.use("/apply", applicationRouter);

export default app;