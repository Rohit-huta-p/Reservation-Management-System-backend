const mongoose = require("mongoose");

const reservationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    table: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Table",
      required: true,
    },
    date: {
      type: String,
      required: true,
    },
    timeSlot: {
      type: String,
      required: true,
    },
    seatsNeeded: {
      type: Number,
      required: true,
      min: 1,
    },
  },
  { timestamps: true }
);

// still prevents double booking
reservationSchema.index(
  { table: 1, date: 1, timeSlot: 1 },
  { unique: true }
);

module.exports = mongoose.model("Reservation", reservationSchema);
