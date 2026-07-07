import { Router } from "express";

import { applySchema } from "../validators/application.js";
import { ApplicationService } from "../services/application.js";

const router = Router();
const service = new ApplicationService();

router.post("/", async (req, res) => {
  try {
    const data = applySchema.parse(req.body);

    const result = await service.apply(data);

    res.status(201).json(result);
  } catch (error) {
    console.error("APPLICATION ERROR:", error);

    if (error instanceof Error) {
      res.status(400).json({
        success: false,
        message: error.message,
        stack: error.stack,
      });
    } else {
      res.status(400).json({
        success: false,
        error: String(error),
      });
    }
  }
});

export default router;