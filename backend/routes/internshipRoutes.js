
const express = require("express");
const router = express.Router();

// Import controllers
const {
    getAllInternships,
    addInternship,
    updateInternship,
    deleteInternship
} = require("../controllers/internshipController");

// GET - Get all internships
router.get("/", getAllInternships);

// POST - Add an internship
router.post("/", addInternship);

// PUT - Update an internship
router.put("/:id", updateInternship);

// DELETE - Delete an internship
router.delete("/:id", deleteInternship);

module.exports = router;
