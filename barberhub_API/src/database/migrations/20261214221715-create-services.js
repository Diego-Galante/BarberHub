'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('services',
      {
        id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
        name: { type: Sequelize.STRING(200), allowNull: false },
        price: { type: Sequelize.DECIMAL(10, 2), allowNull: false },
        duration_minutes: { type: Sequelize.INTEGER, allowNull: false },
        image_url: { type: Sequelize.TEXT, allowNull: true },
        barbershop_id: { type: Sequelize.INTEGER, references: { model: 'barbershops', key: 'id' }, allowNull: false, onDelete: 'CASCADE' },
        created_at: { type: Sequelize.DATE, allowNull: false },
        updated_at: { type: Sequelize.DATE, allowNull: false }
      }
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('services');
  }
};
