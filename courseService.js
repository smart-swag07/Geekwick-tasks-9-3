const express = require("express");

const app = express();

app.use(express.json());

const courseRoutes = require("./routes/courseRoutes");

app.use("/", courseRoutes);

app.listen(3002, () => {
  console.log("Course Service running on port 3002");
});