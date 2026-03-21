import { Request, Response } from "express";
import { createTable } from "../services/table";

export async function create(req: Request, res: Response) {
  const table = await createTable({ cards: [], players: [], pot: 10000 });

  res.status(200).json(table);
}
