const app = require("./app");
const connectDB = require("./config/db");
const cors = require("cors");
require("dotenv").config();
const express = require("express");
connectDB();

const PORT = process.env.PORT || 5000;

app.use(express.json());
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
