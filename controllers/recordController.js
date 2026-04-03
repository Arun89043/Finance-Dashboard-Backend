const Record = require("../models/Record");

// Create record
exports.createRecord = async (req, res) => {
    try {
        const { amount, type, category, date, notes } = req.body;

        // ✅ VALIDATION (ADD THIS)
        if (!amount || !type || !category || !date) {
            return res.status(400).json({
                message: "All fields (amount, type, category, date) are required"
            });
        }

        const record = new Record({
            amount,
            type,
            category,
            date,
            notes
        });

        await record.save();

        res.status(201).json({
            message: "Record created",
            record
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get all records
exports.getRecords = async (req, res) => {
    try {
        console.log("QUERY:", req.query);

        const { type, category, startDate, endDate } = req.query;

        let filter = {};

        if (type) filter.type = type;
        if (category) filter.category = category;

        if (startDate && endDate) {
            filter.date = {
                $gte: new Date(startDate),
                $lte: new Date(endDate)
            };
        }

        const records = await Record.find(filter);

        res.status(200).json(records);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


// Dashboard summary
exports.getSummary = async (req, res) => {
    try {
        const records = await Record.find();

        let totalIncome = 0;
        let totalExpense = 0;
        let categoryTotals = {};

        records.forEach((r) => {
            // income / expense
            if (r.type === "income") totalIncome += r.amount;
            else totalExpense += r.amount;

            // category totals
            if (!categoryTotals[r.category]) {
                categoryTotals[r.category] = 0;
            }
            categoryTotals[r.category] += r.amount;
        });

        const balance = totalIncome - totalExpense;

        res.status(200).json({
            totalIncome,
            totalExpense,
            balance,
            totalRecords: records.length,   // bonus
            categoryTotals                  // ⭐ new feature
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateRecord = async (req, res) => {
    try {
        const record = await Record.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json({
            message: "Record updated",
            record
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteRecord = async (req, res) => {
    try {
        await Record.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Record deleted"
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};