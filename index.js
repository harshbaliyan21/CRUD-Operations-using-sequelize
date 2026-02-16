const express=require('express');
const mysql=require('mysql2');
const app=express();

const conection = mysql.createConnection({
	host:'localhost',
	user:'root',
	password:'Harshb@4592',
	database:'testDB'
})

conection.connect((err)=>{
	if(err)
	{
		console.error('Error connecting to MySQL database:', err);
		return;
	}
	console.log('Connected to MySQL database');

	const creationquery = `CREATE TABLE STUDENT	(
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
		console.log('Table created successfully');
	});
});


app.get('/',(req,res)=>{
	res.send('Hello World');
});

app.listen(3000,()=>{
	console.log('Server is running on port 3000');
});