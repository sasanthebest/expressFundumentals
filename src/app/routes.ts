// routes.ts
import express from "express";
import postRoutes from "./posts/routes";

// --------------------------------------------------------
const router = express.Router();
const mainApiPrefix = "/api";

// Define module prefixes
const postsApiPrefix = `${mainApiPrefix}/posts`;
router.use(postsApiPrefix, postRoutes);

export default router;
