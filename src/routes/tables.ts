import { Router } from "express";
import * as controller from "../controllers/table";

const router = Router();

router.post("/", controller.create);

export default router;
