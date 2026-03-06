import { Router } from "express";
import orders from "./orders";
import users from "./users";

const router = Router();

router.get("/", (req, res) => {
  res.status(200).send("API is Up!");
});

router.use("/orders", orders);
router.use("/users", users);

export default router;
