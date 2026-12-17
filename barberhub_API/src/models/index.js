const { Sequelize, DataTypes } = require('sequelize');

const ambient = process.env.NODE_ENV || 'development';

const ambient_config = require('../config/database')[ambient];

const sequelize = new Sequelize(ambient_config.database, ambient_config.username, ambient_config.password, { ...ambient_config, define: { underscored: true } });

const db = {
    sequelize,
    User: require('./User')(sequelize, DataTypes),
    Barbershop: require('./Barbershop')(sequelize, DataTypes),
    Professional: require('./Professional')(sequelize, DataTypes),
    Service: require('./Service')(sequelize, DataTypes),
    BusinessHour: require('./BusinessHour')(sequelize, DataTypes),
    Block: require('./Block')(sequelize, DataTypes),
    Appointment: require('./Appointment')(sequelize, DataTypes)
};

const dbArray = Object.values(db)
for( const x of dbArray){
    if(x.associate){
        x.associate(db)
    }
}

module.exports = db;