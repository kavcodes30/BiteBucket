const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

/* DATABASE CONNECTION */

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "kaveri30",   // change if needed
  database: "bitebucket"
});

db.connect((err) => {
  if (err) {
    console.log("Database connection failed:", err);
  } else {
    console.log("Database Connected");
  }
});

/* GET ALL PLACES */

app.get("/places", (req, res) => {

  const sql = "SELECT * FROM places";

  db.query(sql, (err, result) => {
    if (err) {
      console.log(err);
      res.status(500).send("Database error");
      return;
    }

    res.json(result);
  });

});

/* ADD PLACE */

app.post("/places", (req, res) => {

  const { name, address, phone, category, special_dish, notes, priority } = req.body;

  const sql = `
  INSERT INTO places 
  (name,address,phone,category,special_dish,notes,priority)
  VALUES (?,?,?,?,?,?,?)
  `;

  db.query(
    sql,
    [name, address, phone, category, special_dish, notes, priority],
    (err, result) => {

      if (err) {
        console.log(err);
        res.status(500).send("Database error");
        return;
      }

      res.json({ message: "Place added successfully" });

    }
  );

});

/* DELETE PLACE */

app.delete("/places/:id", (req, res) => {

  const id = req.params.id;

  db.query("DELETE FROM places WHERE id = ?", [id], (err) => {

    if (err) {
      console.log(err);
      res.status(500).send("Delete failed");
      return;
    }

    res.json({ message: "Place deleted" });

  });

});

/* START SERVER */

app.listen(5000, () => {
  console.log("Server running on port 5000");
});