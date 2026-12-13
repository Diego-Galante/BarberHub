'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('users',
      {
        id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
        name: { type: Sequelize.STRING(255), allowNull: false },
        email: { type: Sequelize.STRING(255), unique: true, allowNull: false },
        phone: { type: Sequelize.STRING(255), unique: true, allowNull: false },
        password_hash: { type: Sequelize.TEXT, allowNull: false },
        role: { type: Sequelize.ENUM('CLIENT', 'OWNER'), allowNull: false },
        created_at: { type: Sequelize.DATE, allowNull: false },
        updated_at: { type: Sequelize.DATE, allowNull: false }
      }
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('users');
    await queryInterface.dropEnum('enum_users_role')
  }
};
