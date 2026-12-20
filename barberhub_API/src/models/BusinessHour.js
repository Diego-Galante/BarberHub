module.exports = (sequelize, DataTypes) => {
    const BusinessHour = sequelize.define('BusinessHour',
        {
            dayOfWeek: {
                type: DataTypes.INTEGER,
                allowNull: false,
                validate: {
                    isInt: { msg: 'Dia da Semana tem que ser um número inteiro' },
                    min: { args: [0], msg: 'O valor mínimo é 0' },
                    max: { args: [6], msg: 'O valor máximo é 6' }
                }
            },
            opensAt: {
                type: DataTypes.TIME,
                allowNull: false
            },
            closesAt: {
                type: DataTypes.TIME,
                allowNull: false
            },
            breakStart: {
                type: DataTypes.TIME,
                allowNull: true
            },
            breakEnd: {
                type: DataTypes.TIME,
                allowNull: true
            },
            barbershopId: {
                type: DataTypes.INTEGER,
                allowNull: false
            }
        },
        {
            validate: {
                openingAndClosing() {
                    if (this.opensAt >= this.closesAt) {
                        throw new Error('O horário de abertura tem que ser mais cedo que o de fechamento');
                    }
                },
                breakInterval() {
                    if ((this.breakStart == null) || (this.breakEnd == null)) {
                        return;
                    }
                    if (this.opensAt >= this.breakStart || this.breakStart >= this.breakEnd || this.breakEnd >= this.closesAt) {
                        throw new Error('O intervalo tem que estar entre os horários de abertura e fechamento');
                    }
                },
                breakIsNotNull() {
                    if ((this.breakStart == null) !== (this.breakEnd == null)) {
                        throw new Error('Para ter um intervalo tem que ser preenchido o começo e o final');
                    }
                }
            }
        }
    )

    BusinessHour.associate = (models) => {
        BusinessHour.belongsTo(models.Barbershop, { foreignKey: 'barbershopId', onDelete: 'CASCADE' });
    }

    return BusinessHour
}