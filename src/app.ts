import express from "express";
import dotenv from "dotenv";
import helmet from "helmet";
import cors from "cors";
import router from "./api";
dotenv.config();

const PORT = process.env.PORT;

const app = express();
app.use(express.json());
app.use([helmet(), cors()]);

app.get("/", (req, res) => {
  res.status(200).send("Server is Up!");
});

app.use("/api", router);

app.listen(PORT, () => {
  console.log("Server is running at port 3000");
});
