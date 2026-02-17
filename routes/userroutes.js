const express = require('express');
const usercontroller = require('../controller/usercontroller');
const router = express.Router();

router.post('/add',usercontroller.addentries);
router.put('/update/:id',usercontroller.updateentries);
router.delete('/delete/:id',usercontroller.deleteentries); 

module.exports = router;
