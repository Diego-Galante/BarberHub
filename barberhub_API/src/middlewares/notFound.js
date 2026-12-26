const AppError = require("../utils/AppError");

function notFound (req, res, next){
    throw new AppError(`Rota ${req.method} ${req.originalUrl} não encontrada`, 404);
}

module.exports = notFound