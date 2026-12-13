'use strict';

const { DATE } = require('sequelize');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('barbershops',
      {
        id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
        name: { type: Sequelize.STRING(255), allowNull: false },
        email: { type: Sequelize.STRING(255), unique: true, allowNull: false },
        phone: { type: Sequelize.STRING(255), allowNull: false },
        city: { type: Sequelize.STRING(255), allowNull: false },
        address: { type: Sequelize.STRING(255), allowNull: false },
        user_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'users', key: 'id' }, onDelete: 'CASCADE' },
        created_at: { type: DATE, allowNull: false },
        updated_at: { type: DATE, allowNull: false }
      }
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('barbershops');
  }
};
