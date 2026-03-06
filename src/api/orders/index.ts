import { Router } from "express";
import { readOrders } from "../../data";
import { ORDER } from "../../types";
import { auth } from "../../middleware/auth";

const orders = Router();

orders.get("/", auth, async (req, res) => {
  const orders: ORDER[] = await readOrders();
  if (orders) {
    res.status(200).json(orders);
  } else {
    res.status(404).json({ error: "Orders not found!" });
  }
});

export default orders;
