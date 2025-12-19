const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");
const {
  createTable,
  getTables,
  updateTable,
  deleteTable,
  getAvailableTables
} = require("../controllers/tableController");

router.post("/", auth, adminOnly, createTable);
router.put("/:id", auth, adminOnly, updateTable);
router.delete("/:id", auth, adminOnly, deleteTable);
router.get("/", getTables);
router.get("/available", getAvailableTables);

module.exports = router;
