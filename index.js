import express from "express";
import { error } from "node:console";
import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync("shop.db");
const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  return res.send("hi working");
});

app.get("/phones", (req, res) => {
  const brand = req.query.brand;
  const maxPrice = Number(req.query.maxPrice);

  console.log(maxPrice);

  if (maxPrice) {
    const phones = db.prepare("SELECT * FROM phones WHERE price = price < ?");
    const result = phones.all(maxPrice);
    return res.status(200).json(result);
  }

  if (brand) {
    const phone = db.prepare("SELECT * FROM phones WHERE brand = ?");
    const result = phone.all(brand);
    return res.status(200).json(result);
  }
  const phone = db.prepare("SELECT * FROM phones").all();
  return res.status(200).json(phone);
});

app.get("/phones/:id", (req, res) => {
  const { id } = req.params;
  const phone = db.prepare("SELECT * FROM phones WHERE id = ?");

  const result = phone.get(id);

  if (!result) {
    return res.status(404).json({ message: "oldsonguee" });
  } else {
    return res.status(200).json(result);
  }
});

app.post("/phones", (req, res) => {
  const { name, brand, price, stock } = req.body;

  if (!name || !name.trim()) {
    return res.status(400).json({
      error: "Neree bicne uu!",
    });
  }

  if (!brand || !brand.trim()) {
    return res.status(400).json({
      error: "Brand bicne uu!",
    });
  }

  if (typeof price !== "number" || !Number.isFinite(price)) {
    return res.status(400).json({
      error: "Une too baih yostoi!",
    });
  }

  const newPhone = db.prepare(
    "INSERT INTO phones (name, brand, price, stock) VALUES (?, ?, ?, ?)",
  );
  const result = newPhone.run(name, brand, price, stock);

  return res.status(201).json({ message: "amjilttai nemle" });
});

app.put("/phones/:id", (req, res) => {
  const { id } = req.params;
  const { price } = req.body;

  const updated = db.prepare("UPDATE phones SET price = ? WHERE id = ?");
  const result = updated.run(price, id);

  if (result.changes === 0) {
    return res.status(404).json({ message: "oldsngue" });
  } else {
    return res.status(200).json({ message: "success" });
  }
});

app.delete("/phones/:id", (req, res) => {
  const { id } = req.params;
  const deleted = db.prepare("DELETE FROM phones WHERE id = ?");
  const result = deleted.run(id);

  if (result.changes === 0) {
    return res.status(404).json({ message: "oldsngue" });
  } else {
    return res.status(200).json({ message: "ustgatsaan" });
  }
});

app.listen(4000, () => {
  console.log("Server: http://localhost:4000");
});
