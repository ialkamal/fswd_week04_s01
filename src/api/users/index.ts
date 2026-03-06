import { Router } from "express";
import { readUsers, addUser } from "../../data";
import { auth } from "../../middleware/auth";
import { USER } from "../../types";

const users = Router();

users.get("/", async (req, res) => {
  const { id } = req.query;
  const users: USER[] = await readUsers();
  if (id) {
    const [user] = users?.filter((usr) => usr.id == +id);
    if (user) {
      res.status(200).json(user);
    } else {
      res.status(404).json({ error: "User not found!" });
    }
  } else {
    if (users) {
      res.status(200).json(users);
    } else {
      res.status(404).json({ error: "Users not found!" });
    }
  }
});

users.post("/", auth, async (req, res) => {
  const { newUser } = req.body;
  if (!newUser) {
    res.status(400).json({ error: "Bad Request!" });
    return;
  } else {
    const user = await addUser(newUser);
    if (user) {
      res.status(201).json(user);
    }
  }
});

export default users;
