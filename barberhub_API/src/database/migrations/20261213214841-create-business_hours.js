'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('business_hours',
      {
        id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
        day_of_week: { type: Sequelize.INTEGER, allowNull: false },
        opens_at: { type: Sequelize.TIME, allowNull: false },
        closes_at: { type: Sequelize.TIME, allowNull: false },
        break_start: { type: Sequelize.TIME, allowNull: true },
        break_end: { type: Sequelize.TIME, allowNull: true },
        barbershop_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'barbershops', key: 'id' }, onDelete: 'CASCADE' },
        created_at: {type: Sequelize.DATE, allowNull:false},
        updated_at: {type: Sequelize.DATE, allowNull:false}
      }
    );
    await queryInterface.addConstraint('business_hours',
      {
        fields: ['barbershop_id', 'day_of_week'],
        type: 'unique',
        name: 'business_hours_barbershop_id_day_of_week_key'
      }
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('business_hours');
  }
};
