require("dotenv").config();
const express = require("express");
const cors = require("cors");


const todoRoutes = require("./routes/todo-routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/todos", todoRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server Running on Port ${process.env.PORT}`);
});