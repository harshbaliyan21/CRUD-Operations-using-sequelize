const express=require('express');
const mysql=require('mysql2');
const app=express();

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

	const creationquery = `CREATE TABLE users	(
		id INT AUTO_INCREMENT PRIMARY KEY,
		name VARCHAR(255) ,
		email VARCHAR(255)  
	)`

	const creationqueryBuses = `CREATE TABLE buses (
		id INT AUTO_INCREMENT PRIMARY KEY,
		busnumber VARCHAR(255),
		totalseats int,
		availableSeats int
	)`

	const creationquerybookings = `CREATE TABLE bookings (
	id INT AUTO_INCREMENT PRIMARY KEY,
	seatnumber INT
    )`

	const creationquerypaymenttable = `CREATE TABLE payments (
	id INT AUTO_INCREMENT PRIMARY KEY,
	amount int,
	status VARCHAR(255)
	)`



	conection.query(creationquery,(err,result)=>{
		if(err)
		{
			console.error('Error creating table:', err);
			conection.end();
			return;
		}
		console.log('Table created successfully');
	});

	conection.query(creationqueryBuses,(err,result)=>{
		if(err)
		{
			console.error('Error creating buses table:', err);
			conection.end();
			return;
		}
		console.log('Buses table created successfully');
	});

	conection.query(creationquerybookings,(err,result)=>{
		if(err)
		{
			console.error('Error creating bookings table:', err);
			conection.end();
			return;
		}
		console.log('Bookings table created successfully');
	});

	conection.query(creationquerypaymenttable,(err,result)=>{
		if(err)
		{
			console.error('Error creating payments table:', err);
			conection.end();
			return;
		}
		console.log('Payments table created successfully');
	});

});


app.get('/',(req,res)=>{
	res.send('Hello World in users table and buses table and bookings table and payments table');
});

app.listen(3000,()=>{
	console.log('Server is running on port 3000');
});