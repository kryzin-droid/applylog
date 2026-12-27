
const pool = require("../config/database");

// GET - Get all internships
const getAllInternships = async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM internships ORDER BY created_at DESC"
        );

        res.status(200).json(result.rows);

    } catch (error) {
        console.error("Error fetching internships:", error.message);

        res.status(500).json({
            message: "Server error while fetching internships"
        });
    }
};

// POST - Add a new internship
const addInternship = async (req, res) => {
    try {
        const { company, role, status, deadline, url } = req.body;

        const result = await pool.query(
            `INSERT INTO internships
            (company, role, status, deadline, url)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING *`,
            [company, role, status || "Applied", deadline || null, url || null]
        );

        res.status(201).json({
            message: "Internship added successfully!",
            internship: result.rows[0]
        });

    } catch (error) {
        console.error("Error adding internship:", error.message);

        res.status(500).json({
            message: "Server error while adding internship"
        });
    }
};

// PUT - Update an existing internship
const updateInternship = async (req, res) => {
    try {
        const id = Number(req.params.id);

        const existingResult = await pool.query(
            "SELECT * FROM internships WHERE id = $1",
            [id]
        );

        if (existingResult.rows.length === 0) {
            return res.status(404).json({
                message: "Internship not found"
            });
        }

        const existing = existingResult.rows[0];

        const {
            company,
            role,
            status,
            deadline,
            url
        } = req.body;

        const result = await pool.query(
            `UPDATE internships
            SET company = $1,
                role = $2,
                status = $3,
                deadline = $4,
                url = $5
            WHERE id = $6
            RETURNING *`,
            [
                company ?? existing.company,
                role ?? existing.role,
                status ?? existing.status,
                deadline === undefined ? existing.deadline : deadline || null,
                url ?? existing.url,
                id
            ]
        );

        res.status(200).json({
            message: "Internship updated successfully!",
            internship: result.rows[0]
        });

    } catch (error) {
        console.error("Error updating internship:", error.message);

        res.status(500).json({
            message: "Server error while updating internship"
        });
    }
};

// DELETE - Delete an internship
const deleteInternship = async (req, res) => {
    try {
        const id = Number(req.params.id);

        const result = await pool.query(
            "DELETE FROM internships WHERE id = $1 RETURNING *",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Internship not found"
            });
        }

        res.status(200).json({
            message: "Internship deleted successfully!"
        });

    } catch (error) {
        console.error("Error deleting internship:", error.message);

        res.status(500).json({
            message: "Server error while deleting internship"
        });
    }
};

// Export all controllers
module.exports = {
    getAllInternships,
    addInternship,
    updateInternship,
    deleteInternship
};
