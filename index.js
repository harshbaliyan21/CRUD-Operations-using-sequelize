const express=require('express');
const db=require('./utils/db-connection');
const userRoutes=require('./routes/userroutes');

const studentmodel=require('./models/student');


const app=express();
app.use(express.json());

app.get('/',(req,res)=>{
	res.send('Hello World in users table and buses table and bookings table and payments table');
});
app.use('/users',userRoutes);

db.sync({ force: true }).then(()=>{
	console.log('Database synchronized successfully');
	app.listen(3000,()=>{
	console.log('Server is running on port 3000');
});
})
.catch((err)=>{
	console.error('Error synchronizing database:',err);
});
