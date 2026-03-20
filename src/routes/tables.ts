import { Router } from "express";
import { tableController } from "../controllers/table";

const router = Router();
const controller = new tableController();

router.post("/", controller.create);

export default router;
