const express = require('express');
const Professional = require('../model/professional');

const router = express.Router();

// get all data
router.get("/", async (req, res) => {
    try {
        const professionals = await Professional.find();
        res.status(200).json(professionals);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
});

// get one data by id
router.get("/:id", async (req, res) => {
    try {
        const professional = await Professional.findById(req.params.id);
        if (!professional) {
            return res.status(404).json({ error: "Professional not found" });
        }
        res.status(200).json(professional);
    } catch (error) {
        console.error(error);
        res.status(400).json({ error: "Invalid ID format" });
    }
});

// add new data
router.post("/", async (req, res) => {
    try {
        const { name, profession, location } = req.body;
        if (!name || !profession || !location) {
            return res.status(400).json({ error: "All fields are required" });
        }

        const newProfessional = new Professional({ name, profession, location });
        const saved = await newProfessional.save();
        res.status(201).json(saved);
    } catch (error) {
        console.error(error);
        res.status(400).json({ error: error.message });
    }
});

// delete data by id
router.delete("/:id", async (req, res) => {
    try {
        const deleted = await Professional.findByIdAndDelete(req.params.id);
        if (!deleted) {
            return res.status(404).json({ error: "Professional not found" });
        }
        res.status(200).json({ message: "Data purged from registry successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
});

// update data by id
router.put("/:id", async (req, res) => {
    try {
        const updated = await Professional.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updated) {
            return res.status(404).json({ error: "Professional not found" });
        }
        res.status(200).json(updated);
    } catch (error) {
        console.error(error);
        res.status(400).json({ error: error.message });
    }
});

module.exports = router;