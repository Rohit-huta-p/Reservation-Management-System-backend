const express = require("express");
const app = express();
const cors = require("cors");
app.use(cors(
  {
  // origin: 'http://localhost:5173',
  origin: 'https://reservation-management-system-fronte.onrender.com',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
  }
));
app.use(express.json());

app.use("/auth", require("./routes/authRoutes"));
app.use("/tables", require("./routes/tableRoutes"));
app.use("/reservations", require("./routes/reservationRoutes"));
app.use("/admin", require("./routes/adminRoutes"));

module.exports = app;
