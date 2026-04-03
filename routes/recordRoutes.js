const express = require("express");
const router = express.Router();

const { createRecord, getRecords, getSummary, updateRecord, deleteRecord } = require("../controllers/recordController");
const auth = require("../middleware/authMiddleware");

// Admin only → create
router.post("/", auth(["admin"]), createRecord);

// Admin + Analyst → view
router.get("/", auth(["admin", "analyst"]), getRecords);

// Summary API
router.get("/summary", auth(["admin", "analyst"]), getSummary);

// update (admin only)
router.put("/:id", auth(["admin"]), updateRecord);

// delete (admin only)
router.delete("/:id", auth(["admin"]), deleteRecord);

module.exports = router;