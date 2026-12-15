const { Sequelize } = require('sequelize');

const ambient = process.env.NODE_ENV || 'development';

const ambient_config = require('../config/database')[ambient];

const sequelize = new Sequelize(ambient_config.database, ambient_config.username, ambient_config.password, {...ambient_config, define:{underscored: true}});


module.exports = { sequelize };