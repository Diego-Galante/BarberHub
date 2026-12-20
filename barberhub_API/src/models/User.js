module.exports = (sequelize, DataTypes) => {
    const User = sequelize.define('User', {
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
            unique: true,
            validate: {
                notEmpty: { msg: 'Telefone não pode ser vazio' }, len: { args: [11, 11], msg: 'Telefone tem que ter 11 dígitos' }, isNumeric: { msg: 'Telefone tem que ser numérico' }
            }
        },
        passwordHash: { type: DataTypes.TEXT, allowNull: false },
        role: {
            type: DataTypes.ENUM('CLIENT', 'OWNER'),
            allowNull: false,
            validate: { isIn: { args: [['CLIENT', 'OWNER']], msg: 'Conta deve ser CLIENT ou OWNER' } },
        },
    }, {
        defaultScope: { attributes: { exclude: ['passwordHash'] } },
        scopes: {
            withPassword: {
                attributes: { include: ['passwordHash'] }
            }
        }
    }
    );

    User.associate = (models) => {
        User.hasMany(models.Barbershop, { foreignKey: 'userId', onDelete: 'CASCADE' });
        User.hasMany(models.Appointment, { foreignKey: 'userId', onDelete: 'RESTRICT' })
    }

    return User;
};