const { get } = require('../routes/userroutes');
const db = require('../utils/db-connection');

const addentries = (req, res) => {
	const { name, email, age } = req.body;
	const query = 'INSERT INTO student (name, email, age) VALUES (?, ?, ?)';
	db.query(query, [name, email, age], (err, result) => {
		if (err) {
			console.error('Error inserting data:', err);	
			res.status(500).json({ error: 'Failed to add entry' });
			return;
		}	
		res.status(201).json({ message: 'Entry added successfully', id: result.insertId });
	});
};

const getentries = (req, res) => {
	const query = 'SELECT * FROM student';
	db.query(query, (err, results) => {
		if (err) {
			console.error('Error fetching data:', err);
			res.status(500).json({ error: 'Failed to fetch entries' });
			return;
		}
		res.status(200).json(results);
	});
}

const getentriesbyid = (req, res) => {
	const { id } = req.params;
	const query = 'SELECT * FROM student WHERE id = ?';
	db.query(query, [id], (err, results) => {
		if (err) {
			console.error('Error fetching data:', err);
			res.status(500).json({ error: 'Failed to fetch entry' });
			return;
		}
		if (results.length === 0) {
			res.status(404).json({ error: 'Entry not found' });
			return;
		}
		res.status(200).json(results[0]);
	});
}


const updateentries = (req, res) => {
	const { id, name, email, age } = req.body;
	const query = 'UPDATE student SET name = ?, email = ?, age = ? WHERE id = ?';
	db.query(query, [name, email, age, id], (err, result) => {
		if (err) {
			console.error('Error updating data:', err);
			res.status(500).json({ error: 'Failed to update entry' });
			return;
		}
		if (result.affectedRows === 0) {
			res.status(404).json({ error: 'Entry not found' });
			return;
		}
		res.status(200).json({ message: 'Entry updated successfully', affectedRows: result.affectedRows });
	});
}


const deleteentries = (req, res) => {
	const { id } = req.params;
	const query = 'DELETE FROM student WHERE id = ?';
	db.query(query, [id], (err, result) => {
		if (err) {
			console.error('Error deleting data:', err);
			res.status(500).json({ error: 'Failed to delete entry' });
			return;
		}
		res.status(200).json({ message: 'Entry deleted successfully', affectedRows: result.affectedRows });
	});
}


module.exports = {
  addentries,
  getentries,
  getentriesbyid,
  updateentries,
  deleteentries
};
