import express, { urlencoded } from "express";
import cors from "cors";
import dotenv from "dotenv";

const PORT = 3000;
const app = express();

dotenv.config();

app.use(cors({ origin: "*" }));
app.use(express.json());
app.use(urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({
    message: "the api is working",
    status: 200,
  });
});

app.listen(PORT, () => {
  console.log(`listening on port : ${PORT}`);
});
