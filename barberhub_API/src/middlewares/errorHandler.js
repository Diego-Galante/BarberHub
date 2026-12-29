const AppError = require("../utils/AppError");
const { ValidationError, UniqueConstraintError } = require('sequelize')

function errorHandler(err, req, res, next) {
    if (err instanceof AppError) {
        return res.status(err.statusCode).json({ error: { message: err.message, details: err.details } })
    }
    if (err instanceof UniqueConstraintError) {
        return res.status(409).json({ error: { message: 'Dados já existentes', details: err.errors.map((erro) => erro.message) } })
    }
    if (err instanceof ValidationError) {
        return res.status(400).json({ error: { message: 'Dados inválidos', details: err.errors.map((erro) => erro.message) } })
    }
    if (err.type === 'entity.parse.failed'){
        return res.status(400).json({ error: { message: 'JSON inválido' } })
    }
    else {
        console.error(err)
        return res.status(500).json({ error: { message: 'Erro no sistema' } })
    }
}
module.exports = errorHandler