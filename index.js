const express=require('express');
const db=require('./utils/db-connection');
const userRoutes=require('./routes/userroutes');
const app=express();
app.use(express.json());

app.get('/',(req,res)=>{
	res.send('Hello World in users table and buses table and bookings table and payments table');
});
app.use('/users',userRoutes);


app.listen(3000,()=>{
	console.log('Server is running on port 3000');
});