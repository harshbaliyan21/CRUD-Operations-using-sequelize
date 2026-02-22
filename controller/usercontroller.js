const { get } = require('../routes/userroutes');
const db = require('../utils/db-connection');
const Student = require('../models/student');

const addentries = async(req, res) => {
	 try{
         const { name, email } = req.body;
		 const student = await Student.create({
			 name,
			email 
      });

		 res.status(201).json({ message: `Student with name ${name} added successfully` });
	 }
	 catch(err) 
	 { 
		 res.status(500).json({ error: 'Failed to add student entry' });
	 }
	 
	}

const getentries = async(req, res) => {
	try {
		const students = await Student.findAll();
		res.status(200).json(students);
	} catch (err) {
		res.status(500).json({ error: 'Failed to fetch entries' });
	}
}

const getentriesbyid = async(req, res) => {
	const { id } = req.params;
	try {
		const student = await Student.findByPk(id);
		if (!student) {
			return res.status(404).json({ error: 'Entry not found' });
		}
		res.status(200).json(student);
	} catch (err) {
		res.status(500).json({ error: 'Failed to fetch entry' });
	}
	
}


const updateentries = async(req, res) => {
	try {
		const { id } = req.params;
		const { name, email } = req.body;

		const student = Student.findByPk(id);
		if (!student) {
			return res.status(404).json({ error: 'Entry not found' });
		}

		res.status(200).json({ message: `Entry with name ${name} updated successfully` });

  	}
	catch (err) {
		res.status(500).json({ error: 'Failed to update entry' });
	}
}


const deleteentries = async(req, res) => {
	try {
		const { id } = req.params;
		const student = await Student.findByPk(id);
		if (!student) {
			return res.status(404).json({ error: 'Entry not found' });
		}
		await student.destroy();
		res.status(200).json({ message: 'Entry deleted successfully' });
  	}
	catch (err) {
		res.status(500).json({ error: 'Failed to delete entry' });
	}
}


module.exports = {
  addentries,
  getentries,
  getentriesbyid,
  updateentries,
  deleteentries
};
