const { createConnection } = require('mysql2');
const db = require('../utils/db-connection');

const addentries=(req,res)=>{
  const {name,email}=req.body;
  const insertQuery = `INSERT INTO users (name, email) VALUES (?, ?)`;
  db.query(insertQuery, [name, email], (err, result) => {
	if (err){
		console.error('Error inserting data:', err);
		res.status(500).send('Error inserting data');
		Connection.end();
		return;
	}
	res.status(200).send(`user with name ${name} inserted successfully`);
  });
}

const updateentries=(req,res)=>{
  const {id}=req.params;
  const {name,email}=req.body;
  const updateQuery = `UPDATE users SET name = ?, email = ? WHERE id = ?`;

  db.query(updateQuery, [name, email, id], (err, result) => {
	if (err){
		console.error('Error updating data:', err);
		res.status(500).send('Error updating data');
		db.end(); 
		return; 
	}   
	if(result.affectedRows === 0){
		res.status(404).send(`user with id ${id} not found`);
		db.end();
		return;
	}
	res.status(200).send(`user with id ${id} updated successfully`);


	   });
}

const deleteentries=(req,res)=>{
  const {id}=req.params;
  const deleteQuery = `DELETE FROM users WHERE id = ?`;
  db.query(deleteQuery, [id], (err, result) => {
	if (err){
		console.error('Error deleting data:', err);
		res.status(500).send('Error deleting data');
		db.end(); 
		return; 
	}
	if(result.affectedRows === 0){
		res.status(404).send(`user with id ${id} not found`);
		db.end();
		return;
	}
	res.status(200).send(`user with id ${id} deleted successfully`);
  });
}


module.exports={
	addentries,
	updateentries,
	deleteentries
}