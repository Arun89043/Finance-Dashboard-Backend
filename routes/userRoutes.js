const express = require("express");
const router = express.Router();

const { createUser, getUsers } = require("../controllers/userController");
const auth = require("../middleware/authMiddleware");

// Only admin can create user
router.post("/create", auth(["admin"]), createUser);

// admin + analyst can view users
router.get("/", auth(["admin", "analyst"]), getUsers);

module.exports = router;