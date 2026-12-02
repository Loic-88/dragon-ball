import express, { json } from "express";
import { config } from "dotenv";
import cors from "cors";
import { Pool } from "pg";

config();
const PORT = process.env.API_PORT;
const app = express();
app.use(cors());
app.use(json());

const db = new Pool({
  host: process.env.PG_HOST,
  port: Number(process.env.PG_PORT),
  user: process.env.PG_USER,
  password: process.env.PG_PASSWORD,
  database: process.env.PG_DATABASE,
});

app.get("/", (req, res) => {
  res.json({ msg: "Hello World!" });
});

app.get("/characters", async (req, res) => {
  const { rows } = await db.query(
    "SELECT id, name, category, description, image FROM character",
  );
  res.json(rows);
});

app.get("/characters/:id", async (req, res) => {
  const { rows } = await db.query(
    "SELECT id, name, category, description, image FROM character WHERE id=$1",
    [Number(req.params.id)],
  );
  res.json(rows[0]);
});

app.delete("/characters/:id", async (req, res) => {
  const { rows } = await db.query("DELETE FROM character WHERE id=$1", [
    Number(req.params.id),
  ]);
  res.json(rows[0]);
});

app.post("/characters", async (req, res) => {
  const { rows } = await db.query(
    `INSERT INTO character (name, category, description, image) VALUES ($1, $2, $3, $4)`,
    [req.body.name, req.body.category, req.body.description, req.body.image],
  );

  res.json(rows);
});

app.put("/characters/:id", async (req, res) => {
  const { id } = req.params;
  const { name, category, description, image } = req.body;
  const { rows } = await db.query(
    `UPDATE character SET name=$1, category=$2, description=$3, image=$4 WHERE id=$5`,
    [name, category, description, image, id],
  );
  res.json(rows[0]);
});

app.listen(PORT, () => {
  console.log(`API available on http://localhost:${PORT} !`);
});
