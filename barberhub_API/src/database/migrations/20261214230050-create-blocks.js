'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('blocks',
      {
        id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
        starts_at: { type: Sequelize.DATE, allowNull: false },
        ends_at: { type: Sequelize.DATE, allowNull: false },
        reason: { type: Sequelize.TEXT, allowNull: true },
        barbershop_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'barbershops', key: 'id' }, onDelete: 'CASCADE' },
        professional_id: { type: Sequelize.INTEGER, allowNull: true, references: { model: 'professionals', key: 'id' }, onDelete: 'CASCADE' },
        created_at: { type: Sequelize.DATE, allowNull: false },
        updated_at: { type: Sequelize.DATE, allowNull: false }
      }
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('blocks');
  }
};
