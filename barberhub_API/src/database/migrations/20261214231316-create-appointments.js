'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('appointments',
      {
        id: {type: Sequelize.INTEGER, primaryKey:true, allowNull:false, autoIncrement:true},
        starts_at: {type: Sequelize.DATE, allowNull:false},
        ends_at: {type: Sequelize.DATE, allowNull:false},
        cancel_reason: {type: Sequelize.TEXT, allowNull:true},
        status: {type: Sequelize.ENUM('SCHEDULED', 'COMPLETED', 'CANCELED'), allowNull:false, defaultValue: 'SCHEDULED'},
        user_id: { type: Sequelize.INTEGER, allowNull: false, references:{model:'users', key:'id'}, onDelete: 'RESTRICT'},
        barbershop_id: { type: Sequelize.INTEGER, allowNull: false, references:{model:'barbershops', key:'id'}, onDelete: 'RESTRICT'},
        service_id: { type: Sequelize.INTEGER, allowNull: false, references:{model:'services', key:'id'}, onDelete: 'RESTRICT'},
        professional_id: { type: Sequelize.INTEGER, allowNull: false, references:{model:'professionals', key:'id'}, onDelete: 'RESTRICT'},
        created_at: {type: Sequelize.DATE, allowNull:false},
        updated_at: {type: Sequelize.DATE, allowNull:false}
      }
    );
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('appointments');
    await queryInterface.dropEnum('enum_appointments_status')
  }
};
