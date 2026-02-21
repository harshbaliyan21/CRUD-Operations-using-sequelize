const Sequelize = require('sequelize');

const sequelize=new Sequelize('userdb','root','Harshb@4592',{
	host:'localhost',
	dialect:'mysql'
});

(async () => {
	try {
		await sequelize.authenticate();
		console.log('Connection has been established successfully.');
	} catch (err) {
		console.error('Unable to connect to the database:', err);
	}
})();


module.exports = sequelize;



// const mysql = require('mysql2');

// const conection = mysql.createConnection({
// 	host:'localhost',
// 	user:'root',
// 	password:'Harshb@4592',
// 	database:'userdb'
// })

// conection.connect((err)=>{
// 	if(err)
// 	{
// 		console.error('Error connecting to MySQL database:', err);
// 		return;
// 	}
// 	console.log('Connected to MySQL database');

// 	const creationquery = `CREATE TABLE if not exists student	(
// 		id INT AUTO_INCREMENT PRIMARY KEY,
// 		name VARCHAR(255) ,
// 		email VARCHAR(255),
// 		age INT  
// 	)`
//       conection.query(creationquery,(err,result)=>{
// 		if(err)
// 		{
// 			console.error('Error creating table:', err);
// 			conection.end();
// 			return;
// 		}
// 		console.log(' student Table created successfully');
// 	});
// });
	

// // module.exports = conection;