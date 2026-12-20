module.exports = (sequelize, DataTypes) => {
    const Professional = sequelize.define('Professional', {
        name: {
            type: DataTypes.STRING(255),
            allowNull: false,
            validate: {
                len: { args: [2, 255], msg: 'Nome tem que ter entre 2 e 255 caracteres' },
                notEmpty: { msg: 'O nome do profissional não pode ser vazio' }
            }
        },
        active: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: true
        },
        barbershopId: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    }
    )

    Professional.associate = (models) => {
        Professional.hasMany(models.Appointment, { foreignKey: 'professionalId', onDelete: 'RESTRICT' });
        Professional.belongsTo(models.Barbershop, { foreignKey: 'barbershopId', onDelete: 'CASCADE' });
        Professional.belongsToMany(models.Service, { through: 'professional_services', foreignKey: 'professionalId', otherKey: 'serviceId' });
        Professional.hasMany(models.Block, { foreignKey: 'professionalId', onDelete: 'CASCADE' });
    }

    return Professional;
}