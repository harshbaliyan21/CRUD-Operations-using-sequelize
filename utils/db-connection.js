const mysql = require('mysql2');

const conection = mysql.createConnection({
	host:'localhost',
	user:'root',
	password:'Harshb@4592',
	database:'userdb'
})

conection.connect((err)=>{
	if(err)
	{
		console.error('Error connecting to MySQL database:', err);
		return;
	}
	console.log('Connected to MySQL database');

	const creationquery = `CREATE TABLE if not exists users	(
		id INT AUTO_INCREMENT PRIMARY KEY,
		name VARCHAR(255) ,
		email VARCHAR(255)  
	)`
      conection.query(creationquery,(err,result)=>{
		if(err)
		{
			console.error('Error creating table:', err);
			conection.end();
			return;
		}
		console.log(' User Table created successfully');
	});

	const creationquery2 = `CREATE TABLE if not exists buses	(
	id INT AUTO_INCREMENT PRIMARY KEY,
	bus_number VARCHAR(255) ,
	available_seats INT  
)`

conection.query(creationquery2,(err,result)=>{
	if(err)
	{
		console.error('Error creating table:', err);
		conection.end();
		return;
	}
	console.log(' Bus Table created successfully');

});

});

module.exports = conection;