const express = require("express");

const app = express();

app.use(express.json());

const studentRoutes = require("./routes/studentRoutes");

app.use("/", studentRoutes);

app.listen(3001, () => {
  console.log("Student Service running on port 3001");
});