const User = require("../models/User");

// Create User
exports.createUser = async (req, res) => {
    try {
        const { name, email, role } = req.body;

        const user = new User({
            name,
            email,
            role
        });

        await user.save();

        res.status(201).json({
            message: "User created successfully",
            user
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get all users
exports.getUsers = async (req, res) => {
    try {
        const users = await User.find();

        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};