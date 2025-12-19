const Reservation = require("../models/Reservation");


exports.getAllReservations = async (req, res) => {
  const reservations = await Reservation.find()
    .populate("user", "name email")
    .populate("table", "tableNumber capacity");

  res.json(reservations);
};

exports.cancelReservation = async (req, res) => {
  try {
    const reservation = await Reservation.findByIdAndDelete(req.params.id);

    if (!reservation) {
      return res.status(404).json({ message: "Reservation not found" });
    }

    res.json({ message: "Reservation cancelled successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
