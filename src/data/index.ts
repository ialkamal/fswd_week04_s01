import fs from "fs/promises";
import dotenv from "dotenv";
import { USER } from "../types/index";
dotenv.config();

const USERS = process.env.USERS;
const ORDERS = process.env.ORDERS;

export const readUsers = async () => {
  try {
    if (!USERS) return null;
    const data = await fs.readFile(USERS, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    console.error("Error reading users file:", err);
  }
};

export const addUser = async (newUser: USER) => {
  try {
    if (!newUser) return null;
    let data = await readUsers();
    data = [...data, newUser];
    if (!USERS) return null;
    await fs.writeFile(USERS, JSON.stringify(data));
    return newUser;
  } catch (err) {
    console.error("Error reading users file:", err);
  }
};

export const readOrders = async () => {
  try {
    if (!ORDERS) return null;
    const data = await fs.readFile(ORDERS, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    console.error("Error reading orders file:", err);
  }
};
