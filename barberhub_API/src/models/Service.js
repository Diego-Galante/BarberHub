module.exports = (sequelize, DataTypes) => {
    const Service = sequelize.define('Service', {
        name: {
            type: DataTypes.STRING(200),
            allowNull: false,
            validate: {
                notEmpty: { msg: 'O nome do Serviço não pode ser vazio' }
            }
        },
        price: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
            validate: {
                isDecimal: { msg: 'Preço tem que ser um número decimal' },
                negativePrice(value) {
                    if (value <= 0) {
                        throw new Error('O preço tem que ser um valor maior que zero reais')
                    }
                }
            }
        },
        durationMinutes: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                isInt: { msg: 'Duração tem que ser um número inteiro' },
                negativeDuration(value) {
                    if (value <= 0) {
                        throw new Error('A duração tem que ser um valor maior que zero minutos')
                    }
                }
            }
        },
        imageUrl: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        barbershopId: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    }
    )

    return Service;
}