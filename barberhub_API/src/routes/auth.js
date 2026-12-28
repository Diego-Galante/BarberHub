const express = require('express');
const { register } = require('../services/authService');
const validate = require('../middlewares/validate');
const { registerSchema } = require('../validations/authSchemas');
const router = express.Router();

router.post('/register', validate(registerSchema), async (req, res) => {
    const user = await register(req.body)
    res.status(201).json({ data: user })
})


module.exports = router