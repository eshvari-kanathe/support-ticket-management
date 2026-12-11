
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createTicket,
  getTickets,
  getTicketById,
  updateTicket,
  deleteTicket,
} = require("../controllers/ticketController");

router.use(protect);

router.get("/", getTickets);

router.post("/", createTicket);

router.get("/:id", getTicketById);

router.put("/:id", updateTicket);

router.delete("/:id", deleteTicket);

module.exports = router;
