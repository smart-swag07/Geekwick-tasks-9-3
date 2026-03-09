const express = require("express");

const app = express();

app.get("/colleges", (req, res) => {
  res.json([
    { id: 1, name: "ATME College" },
    { id: 2, name: "MIT College" }
  ]);
});

app.listen(3003, () => {
  console.log("College Service running on port 3003");
});