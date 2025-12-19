const Table = require("../models/Table");
const Reservation = require("../models/Reservation");

exports.createTable = async (req, res) => {
  try {
    const { tableNumber, capacity } = req.body;

    const table = await Table.create({
      tableNumber,
      capacity,
    });

    res.status(201).json(table);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getTables = async (req, res) => {
  const tables = await Table.find({ isActive: true });
  res.json(tables);
};


exports.updateTable = async (req, res) => {
  try {
    const table = await Table.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!table) {
      return res.status(404).json({ message: "Table not found" });
    }

    res.json(table);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteTable = async (req, res) => {
  try {
    const table = await Table.findByIdAndDelete(req.params.id);

    if (!table) {
      return res.status(404).json({ message: "Table not found" });
    }

    res.json({ message: "Table deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getAvailableTables = async (req, res) => {
  try {
    const { date, timeSlot } = req.query;

    // 1. Find booked tables for given date & time

    const bookedTables = await Reservation.find({
      date,
      timeSlot,
    }).select("table");

    const bookedTableIds = bookedTables.map(r => r.table);

    // 2. Find tables NOT in booked list
    const availableTables = await Table.find({
      _id: { $nin: bookedTableIds },
      isActive: true,
    });

    res.json(availableTables);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

