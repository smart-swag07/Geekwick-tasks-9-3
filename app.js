const express = require("express");

const app = express();

app.use(express.json());

const studentRoutes = require("./routes/studentRoutes");
const courseRoutes = require("./routes/courseRoutes");

app.use("/", studentRoutes);
app.use("/", courseRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});