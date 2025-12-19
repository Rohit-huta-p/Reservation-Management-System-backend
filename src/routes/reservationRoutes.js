const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const {
  createReservation,
  cancelMyReservation,
  getMyReservations,
} = require("../controllers/reservationController");

router.post("/", auth, createReservation);
router.delete("/:id", auth, cancelMyReservation);
router.get("/my", auth, getMyReservations);

module.exports = router;
