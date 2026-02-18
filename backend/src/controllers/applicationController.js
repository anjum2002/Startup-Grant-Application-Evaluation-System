const db = require('../config/db');

const submitApplication = async (req, res) => {
    try {
        const { title, description, fundingRequested } = req.body;
        const applicantId = req.user.id;

        const query = `
      INSERT INTO applications (applicant_id, title, description, funding_requested)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `;
        const values = [applicantId, title, description, fundingRequested];
        const { rows } = await db.query(query, values);

        res.status(201).json(rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error during application submission' });
    }
};

const getApplications = async (req, res) => {
    try {
        let query = 'SELECT * FROM applications';
        let values = [];

        if (req.user.role === 'applicant') {
            query += ' WHERE applicant_id = $1';
            values = [req.user.id];
        }

        const { rows } = await db.query(query, values);
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error fetching applications' });
    }
};

module.exports = { submitApplication, getApplications };
