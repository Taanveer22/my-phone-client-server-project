const express = require("express");
const cors = require("cors");
const phones = require("./phonesData.json");
const app = express();
const port = 5000;

app.use(cors());

app.get("/", (req, res) => {
  res.send("phones data coming soon");
});

app.get("/phones", (req, res) => {
  res.send(phones);
});

app.get("/phones/:id", (req, res) => {
  const id = parseInt(req.params.id);
  console.log("req.params.id : ", id);
  const phone = phones.find((item) => item.id === id) || {};
  res.send(phone);
});

app.listen(port, () => {
  console.log(`my phone servers is running on port : ${port}`);
});
