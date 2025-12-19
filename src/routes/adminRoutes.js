const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");
const {
  getAllReservations,
  cancelReservation,
} = require("../controllers/adminController");

// Admin only routes
router.get("/reservations", auth, adminOnly, getAllReservations);
router.delete("/reservations/:id", auth, adminOnly, cancelReservation);

module.exports = router;
