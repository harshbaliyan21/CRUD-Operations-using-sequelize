const db = require('../utils/db-connection');

const addentries = (req, res) => {
  const { name, email } = req.body;

  const insertQuery = `INSERT INTO users (name, email) VALUES (?, ?)`;

  db.query(insertQuery, [name, email], (err, result) => {
    if (err) {
      console.error('Error inserting data:', err);
      return res.status(500).send('Error inserting data');
    }

    res.status(200).send(`User with name ${name} inserted successfully`);
  });
};

const getentries = (req, res) => {
  const selectQuery = `SELECT * FROM users`;

  db.query(selectQuery, (err, results) => {
    if (err) {
      console.error('Error fetching data:', err);
      return res.status(500).send('Error fetching data');
    }

    res.status(200).json(results);
  });
};

const addbuses = (req, res) => {
	console.log("BODY RECEIVED:", req.body);

  const { bus_number, available_seats } = req.body;

  const insertQuery = `
    INSERT INTO buses (bus_number, available_seats)
    VALUES (?, ?)
  `;

  db.query(insertQuery, [bus_number, available_seats], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send('Error inserting data');
    }

    res.status(200).send(`Bus ${bus_number} inserted successfully`);
  });
};


const getbuses = (req, res) => {
  const selectQuery = `SELECT * FROM buses WHERE available_seats > 10`;

  db.query(selectQuery, (err, results) => {
    if (err) {
      console.error('Error fetching data:', err);
      return res.status(500).send('Error fetching data');
    }

    res.status(200).json(results);
  });
};

module.exports = {
  addentries,
  getentries,
  addbuses,
  getbuses
};
