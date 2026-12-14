'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('professional_services',
      {
        id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
        professional_id: { type: Sequelize.INTEGER, references: { model: 'professionals', key: 'id' }, allowNull: false, onDelete: 'CASCADE' },
        service_id: { type: Sequelize.INTEGER, references: { model: 'services', key: 'id' }, allowNull: false, onDelete: 'CASCADE' },
        created_at: { type: Sequelize.DATE, allowNull: false },
        updated_at: { type: Sequelize.DATE, allowNull: false }
      }
    );
    await queryInterface.addConstraint('professional_services',
      {
        fields: ['professional_id', 'service_id'],
        type: 'unique',
        name: 'professional_services_professional_id_service_id_key'
      }
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('professional_services');
  }
};
