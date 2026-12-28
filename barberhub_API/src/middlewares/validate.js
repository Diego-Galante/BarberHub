const AppError = require("../utils/AppError")

function validate(schema) {
    return (req, res, next) => {
        const result = schema.safeParse(req.body)
        if (result.success == true) {
            req.body = result.data
            next()
        }
        else {
            throw new AppError('Dados inválidos', 400, result.error.issues.map(i => i.message))
        }
    }
}

module.exports =  validate 