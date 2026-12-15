'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.addConstraint('business_hours',
        {
          fields: ['day_of_week'],
          type: 'check',
          where: Sequelize.literal('day_of_week BETWEEN 0 AND 6'),
          name: 'business_hours_day_of_week_check',
          transaction
        }
      );
      await queryInterface.addConstraint('business_hours',
        {
          fields: ['opens_at'],
          type: 'check',
          where: Sequelize.literal('opens_at < closes_at'),
          name: 'business_hours_opens_at_closes_at_check',
          transaction
        }
      );
      await queryInterface.addConstraint('business_hours',
        {
          fields: ['opens_at'],
          type: 'check',
          where: Sequelize.literal('opens_at < break_start AND break_start < break_end AND break_end < closes_at'),
          name: 'business_hours_opens_at_break_start_break_end_closes_at_check',
          transaction
        }
      );
      await queryInterface.addConstraint('business_hours',
        {
          fields: ['break_start'],
          type: 'check',
          where: Sequelize.literal('(break_start IS NULL) = (break_end IS NULL)'),
          name: 'business_hours_break_start_break_end_check',
          transaction
        }
      );
      await queryInterface.addConstraint('services',
        {
          fields: ['price'],
          type: 'check',
          where: Sequelize.literal('price > 0'),
          name: 'services_price_check',
          transaction
        }
      );
      await queryInterface.addConstraint('services',
        {
          fields: ['duration_minutes'],
          type: 'check',
          where: Sequelize.literal('duration_minutes > 0'),
          name: 'services_duration_minutes_check',
          transaction
        }
      );
      await queryInterface.addConstraint('blocks',
        {
          fields: ['starts_at'],
          type: 'check',
          where: Sequelize.literal('starts_at < ends_at'),
          name: 'blocks_starts_at_ends_at_check',
          transaction
        }
      );
      await queryInterface.addConstraint('appointments',
        {
          fields: ['starts_at'],
          type: 'check',
          where: Sequelize.literal('starts_at < ends_at'),
          name: 'appointments_starts_at_ends_at_check',
          transaction
        }
      );
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.removeConstraint('appointments', 'appointments_starts_at_ends_at_check', { transaction });
      await queryInterface.removeConstraint('blocks', 'blocks_starts_at_ends_at_check', { transaction });
      await queryInterface.removeConstraint('services', 'services_duration_minutes_check', { transaction });
      await queryInterface.removeConstraint('services', 'services_price_check', { transaction });
      await queryInterface.removeConstraint('business_hours', 'business_hours_break_start_break_end_check', { transaction });
      await queryInterface.removeConstraint('business_hours', 'business_hours_opens_at_break_start_break_end_closes_at_check', { transaction });
      await queryInterface.removeConstraint('business_hours', 'business_hours_opens_at_closes_at_check', { transaction });
      await queryInterface.removeConstraint('business_hours', 'business_hours_day_of_week_check', { transaction });
    });
  }
};