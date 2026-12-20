module.exports = (sequelize, DataTypes) => {
    const Block = sequelize.define('Block', {
        startsAt: {
            type: DataTypes.DATE,
            allowNull: false
        },
        endsAt: {
            type: DataTypes.DATE,
            allowNull: false
        },
        reason: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        barbershopId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        professionalId: {
            type: DataTypes.INTEGER,
            allowNull: true
        }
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

    Block.associate = (models) => {
        Block.belongsTo(models.Barbershop, { foreignKey: 'barbershopId', onDelete: 'CASCADE' });
        Block.belongsTo(models.Professional, { foreignKey: 'professionalId', onDelete: 'CASCADE' });
    }

    return Block
}