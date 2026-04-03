const express = require("express");
const app = express();
require("dotenv").config();
const connectDB = require("./config/db");
connectDB();
app.use(express.json());
const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes);


const recordRoutes = require("./routes/recordRoutes");
app.use("/api/records", recordRoutes);

app.get("/", (req, res) => {
    res.send("Finance Backend Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});