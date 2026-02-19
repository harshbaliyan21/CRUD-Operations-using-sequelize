const express = require('express');
const usercontroller = require('../controller/usercontroller');
const router = express.Router();

router.post('/add',usercontroller.addentries);
router.get('/get',usercontroller.getentries);
router.get('/get/:id',usercontroller.getentriesbyid);
router.put('/put/:id',usercontroller.updateentries);
router.delete('/delete/:id',usercontroller.deleteentries);

 
 
module.exports = router;
