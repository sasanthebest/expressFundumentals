import { Router } from "express";
import getAllPosts from "./controller";

const router = Router();
router.get("/allPosts", getAllPosts);

export default router;
