const express = require('express');
const router = express.Router();

router.get('/', function(req, res){
    res.json({data: {status: 'ok'}})
})

module.exports = router