import { Router } from "express";
import { createCode, getUrl } from "../controller/controller";

const router = Router();

router.post("/shorten", createCode);
router.get("/:code", getUrl);

export default router;
