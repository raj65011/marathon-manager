import express from "express";
import cors from "cors";

import healthRouter from "./routes/health.js";

const app = express();

console.log("APP.TS LOADED");

app.use((req, _res, next) => {
  console.log(">>>", req.method, req.url);
  next();
});

app.get("/rah-test", (_req, res) => {
  res.send("THIS IS THE NEW API");
});

app.use(cors());
app.use(express.json());

app.use("/health", healthRouter);

export default app;