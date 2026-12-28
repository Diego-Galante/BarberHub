const { sequelize } = require('../models')
const { DataTypes, Op } = require('sequelize');
const { User } = require('../models')
const AppError = require('../utils/AppError')
const bcrypt = require('bcrypt')

async function register({ name, phone ,email, password, role,  ... params}) {
    const exists = await User.findOne({ where: { [Op.or]: [{ email: email }, { phone:  phone}] } })
    if (exists) {
        throw new AppError('Usuário já existente', 409)
    }
    else {
        const passwordHash = await bcrypt.hash(password, 10)
        const user = await User.create({name: name, phone: phone, email: email, passwordHash: passwordHash, role: role })
        return User.findByPk(user.id)
    }
}

module.exports = { register }