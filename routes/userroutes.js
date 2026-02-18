const express = require('express');
const usercontroller = require('../controller/usercontroller');
const router = express.Router();

router.post('/add',usercontroller.addentries);
router.get('/add',usercontroller.getentries);

router.post('/busadd',usercontroller.addbuses);
router.get('/busget',usercontroller.getbuses);

 
module.exports = router;
