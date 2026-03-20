import { Table } from "../../types/table";
import tableModel from "../models/table";

export async function createTable(table: Table) {
  return await tableModel.insertOne(table);
}
