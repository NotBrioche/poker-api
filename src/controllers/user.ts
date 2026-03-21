import { Request, Response } from "express";
import { Users } from "../services/user";

export async function create(req: Request, res: Response) {
  const user = await Users.create({
    username: "NotBrioche",
    email: "notbrioche@example.com"
  });

  res.status(201).json(user);
}
