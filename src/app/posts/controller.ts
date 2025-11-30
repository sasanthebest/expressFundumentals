import type { Request, Response } from "express";
import { allPosts } from "./data";

export default async function getAllPosts(req: Request, res: Response) {
  return res.status(200).json(allPosts);
}
