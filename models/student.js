const Sequelize=require('sequelize');

const sequelize= require('../utils/db-connection');
const { all } = require('../routes/userroutes');

const Student = sequelize.define('student', {
	id: {
		type: Sequelize.INTEGER,
		autoIncrement: true,
		primaryKey: true,
		allowNull: false
	},

	name: {
		type: Sequelize.STRING,
		allowNull: false	
	},

	email: {
		type: Sequelize.STRING,
		allowNull: false,
		unique: true,	
	},

});

module.exports = Student;
