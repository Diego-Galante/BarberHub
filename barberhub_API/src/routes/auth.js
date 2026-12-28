const express = require('express');
const { register } = require('../services/authService');
const router = express.Router();

router.post('/register', async (req, res) => {
    const user = await register({... req.body})
    res.status(201).json({data: user})
})


module.exports = router