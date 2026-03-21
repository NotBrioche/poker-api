import { User } from "../../types/user";
import userModel from "../models/user";

export class Users {
  static async create(user: User) {
    return await userModel.insertOne(user);
  }
}
