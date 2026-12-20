module.exports = (sequelize, DataTypes) => {
    const Appointment = sequelize.define('Appointment', {
        startsAt: {
            type: DataTypes.DATE,
            allowNull: false
        },
        endsAt: {
            type: DataTypes.DATE,
            allowNull: false
        },
        cancelReason: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        status: {
            type: DataTypes.ENUM('SCHEDULED', 'COMPLETED', 'CANCELED'),
            allowNull: false,
            defaultValue: 'SCHEDULED',
            validate: {
                isIn: { args: [['SCHEDULED', 'COMPLETED', 'CANCELED']], msg: 'O status tem que estar entre os definidos' }
            }
        },
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        barbershopId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        serviceId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        professionalId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },

    }, {
        validate: {
            startingAndEnding() {
                if (this.startsAt != null && this.endsAt != null) {
                    if (this.startsAt >= this.endsAt) {
                        throw new Error('A data inicial tem que ser antes da final');
                    }
                }
            }
        }
    }
    )

    Appointment.associate = (models) => {
        Appointment.belongsTo(models.User, { foreignKey: 'userId', onDelete: 'RESTRICT' });
        Appointment.belongsTo(models.Barbershop, { foreignKey: 'barbershopId', onDelete: 'RESTRICT' });
        Appointment.belongsTo(models.Service, { foreignKey: 'serviceId', onDelete: 'RESTRICT' });
        Appointment.belongsTo(models.Professional, { foreignKey: 'professionalId', onDelete: 'RESTRICT' });
    }

    return Appointment
}