'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.addIndex('appointments', ['professional_id', 'starts_at'], {
        name: 'appointments_professional_id_starts_at_idx',
        transaction
      });
      await queryInterface.addIndex('barbershops', ['city'],
        {
          name: 'barbershops_city_idx',
          transaction
        }
      )
    })
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.removeIndex('barbershops', 'barbershops_city_idx', { transaction });
        await queryInterface.removeIndex('appointments', 'appointments_professional_id_starts_at_idx', { transaction });
    })
  }
};

