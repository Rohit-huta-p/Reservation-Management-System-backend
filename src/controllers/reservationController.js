const Reservation = require("../models/Reservation");


const Table = require("../models/Table");

exports.createReservation = async (req, res) => {
  try {
    const { tableId, date, timeSlot, seatsNeeded } = req.body;

    // Fetch table
    const table = await Table.findById(tableId);
    if (!table) {
      return res.status(404).json({ message: "Table not found" });
    }

    // Seat validation
    if (seatsNeeded > table.capacity) {
      return res.status(400).json({
        message: `Only ${table.capacity} seats available at this table`,
      });
    }

    const reservation = await Reservation.create({
      user: req.user.id,
      table: tableId,
      date,
      timeSlot,
      seatsNeeded,
    });

    res.status(201).json({
      message: "Reservation confirmed",
      reservation,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        message: "Table already booked for this time slot",
      });
    }
    res.status(500).json({ message: error.message });
  }
};

exports.cancelMyReservation = async (req, res) => {
  try {
    const reservation = await Reservation.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!reservation) {
      return res.status(404).json({
        message: "Reservation not found or unauthorized",
      });
    }

    res.json({ message: "Reservation cancelled successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyReservations = async (req, res) => {
  const reservations = await Reservation.find({
    user: req.user.id,
  })
    .populate("table", "tableNumber capacity")
    .sort({ createdAt: -1 });

  res.json(reservations);
};

