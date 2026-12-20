module.exports = (sequelize, DataTypes) => {
    const Barbershop = sequelize.define('Barbershop', {
        name: {
            type: DataTypes.STRING(255),
            allowNull: false,
            validate: {
                notEmpty: { msg: 'Nome não pode ser vazio' }, len: { args: [2, 30], msg: 'Nome precisa ter entre 2 e 30 caracteres' }
            }
        },
        email: {
            type: DataTypes.STRING(255),
            allowNull: false,
            unique: true,
            validate: { isEmail: { msg: 'E-mail inválido' } },
        },
        phone: {
            type: DataTypes.STRING(255),
            allowNull: false,
            validate: {
                notEmpty: { msg: 'Telefone não pode ser vazio' }, len: { args: [10, 11], msg: 'Telefone tem que ter entre 10 e 11 dígitos' }, isNumeric: { msg: 'Telefone tem que ser numérico' }
            }
        },
        city: {
            type: DataTypes.STRING(255),
            allowNull: false,
            validate: {
                notEmpty: { msg: 'Cidade não pode ser vazia' }, len: { args: [2, 255], msg: 'Cidade precisa ter pelo menos 2 caracteres' }
            }
        },
        address: {
            type: DataTypes.STRING(255),
            allowNull: false,
            validate: {
                notEmpty: { msg: 'Endereço não pode ser vazio' }, len: { args: [10, 255], msg: 'Endereço precisa ter pelo menos 10 caracteres' }
            }
        },
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
    })

    Barbershop.associate = (models) => {
        Barbershop.belongsTo(models.User, { foreignKey: 'userId', onDelete: 'CASCADE' });
        Barbershop.hasMany(models.Appointment, { foreignKey: 'barbershopId', onDelete: 'RESTRICT' });
        Barbershop.hasMany(models.Service, { foreignKey: 'barbershopId', onDelete: 'CASCADE' });
        Barbershop.hasMany(models.BusinessHour, { foreignKey: 'barbershopId', onDelete: 'CASCADE' });
        Barbershop.hasMany(models.Professional, { foreignKey: 'barbershopId', onDelete: 'CASCADE' });
        Barbershop.hasMany(models.Block, { foreignKey: 'barbershopId', onDelete: 'CASCADE' });
    }

    return Barbershop
}

