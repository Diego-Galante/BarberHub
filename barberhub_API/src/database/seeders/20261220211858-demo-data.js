'use strict';

const bcrypt = require('bcrypt');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date()
    return queryInterface.sequelize.transaction(async (transaction) => {
      const users = await queryInterface.bulkInsert('users', [
        {
          name: 'Diego',
          email: 'diego@gmail.com',
          phone: '16992358391',
          password_hash: await bcrypt.hash('12345', 10),
          role: 'CLIENT',
          created_at: now,
          updated_at: now
        },
        {
          name: 'Roberto',
          email: 'roberto@gmail.com',
          phone: '16992358392',
          password_hash: await bcrypt.hash('12345', 10),
          role: 'CLIENT',
          created_at: now,
          updated_at: now
        },
        {
          name: 'Claudio',
          email: 'claudio@gmail.com',
          phone: '16992358393',
          password_hash: await bcrypt.hash('12345', 10),
          role: 'CLIENT',
          created_at: now,
          updated_at: now
        },
        {
          name: 'Diego',
          email: 'diego2@gmail.com',
          phone: '16993402911',
          password_hash: await bcrypt.hash('1234', 10),
          role: 'OWNER',
          created_at: now,
          updated_at: now
        },
        {
          name: 'Bruno',
          email: 'bruno@gmail.com',
          phone: '16993402912',
          password_hash: await bcrypt.hash('1234', 10),
          role: 'OWNER',
          created_at: now,
          updated_at: now
        }
      ], { transaction, returning: true })
      const barbershops = await queryInterface.bulkInsert('barbershops', [{
        name: 'TwoBlack',
        email: 'twoblack@gmail.com',
        phone: '1699267481',
        city: 'Ribeirão Preto',
        address: 'Rua Castelo Branco, 301',
        user_id: users[3].id,
        created_at: now,
        updated_at: now
      },
      {
        name: 'OldBarber',
        email: 'oldbarber@gmail.com',
        phone: '1699267482',
        city: 'Serrana',
        address: 'Rua Floriano Peixoto, 301',
        user_id: users[4].id,
        created_at: now,
        updated_at: now
      }
      ], { transaction, returning: true })
      const professionals = await queryInterface.bulkInsert('professionals', [
        {
          name: 'Carlos',
          active: true,
          barbershop_id: barbershops[0].id,
          created_at: now,
          updated_at: now
        },
        {
          name: 'Lucas',
          active: false,
          barbershop_id: barbershops[1].id,
          created_at: now,
          updated_at: now
        },
        {
          name: 'Tiago',
          barbershop_id: barbershops[0].id,
          active: true,
          created_at: now,
          updated_at: now
        }
      ], { transaction, returning: true })
      const services = await queryInterface.bulkInsert('services', [
        {
          name: 'Corte',
          price: 40,
          duration_minutes: 30,
          barbershop_id: barbershops[0].id,
          created_at: now,
          updated_at: now
        },
        {
          name: 'Corte e Barba',
          price: 70,
          duration_minutes: 60,
          barbershop_id: barbershops[1].id,
          created_at: now,
          updated_at: now
        }
      ], { transaction, returning: true })
      await queryInterface.bulkInsert('business_hours', [
        {
          day_of_week: 1,
          opens_at: '09:00:00',
          closes_at: '17:00:00',
          break_start: '12:00:00',
          break_end: '13:00:00',
          barbershop_id: barbershops[0].id,
          created_at: now,
          updated_at: now
        },
        {
          day_of_week: 5,
          opens_at: '07:00:00',
          closes_at: '16:30:00',
          break_start: '12:00:00',
          break_end: '12:30:00',
          barbershop_id: barbershops[1].id,
          created_at: now,
          updated_at: now
        },
        {
          day_of_week: 2,
          opens_at: '12:00:00',
          closes_at: '17:00:00',
          break_start: null,
          break_end: null,
          barbershop_id: barbershops[0].id,
          created_at: now,
          updated_at: now
        }
      ], { transaction })
      await queryInterface.bulkInsert('professional_services', [
        {
          professional_id: professionals[0].id,
          service_id: services[0].id,
          created_at: now,
          updated_at: now
        },
        {
          professional_id: professionals[2].id,
          service_id: services[0].id,
          created_at: now,
          updated_at: now
        },
        {
          professional_id: professionals[1].id,
          service_id: services[1].id,
          created_at: now,
          updated_at: now
        }
      ], { transaction })
      await queryInterface.bulkInsert('blocks', [
        {
          barbershop_id: barbershops[0].id,
          professional_id: professionals[0].id,
          starts_at: '2026-12-15 00:00:00-03',
          ends_at: '2026-12-18 00:00:00-03',
          reason: 'Férias',
          created_at: now,
          updated_at: now
        },
        {
          barbershop_id: barbershops[1].id,
          professional_id: professionals[1].id,
          starts_at: '2027-01-01 00:00:00-03',
          ends_at: '2027-01-03 00:00:00-03',
          reason: 'Indisponibilidade',
          created_at: now,
          updated_at: now
        },
        {
          barbershop_id: barbershops[0].id,
          professional_id: null,
          starts_at: '2026-12-24 00:00:00-03',
          ends_at: '2026-12-26 00:00:00-03',
          reason: 'Feriado',
          created_at: now,
          updated_at: now
        }
      ], { transaction })
      await queryInterface.bulkInsert('appointments', [
        {
          starts_at: '2026-12-21 15:00:00-03',
          ends_at: '2026-12-21 15:30:00-03',
          cancel_reason: 'Indisponibilidade da Barbearia',
          status: 'CANCELED',
          user_id: users[0].id,
          barbershop_id: barbershops[0].id,
          service_id: services[0].id,
          professional_id: professionals[0].id,
          created_at: now,
          updated_at: now
        },
        {
          starts_at: '2026-12-14 15:00:00-03',
          ends_at: '2026-12-14 15:30:00-03',
          cancel_reason: null,
          status: 'SCHEDULED',
          user_id: users[2].id,
          barbershop_id: barbershops[0].id,
          service_id: services[0].id,
          professional_id: professionals[0].id,
          created_at: now,
          updated_at: now
        },
        {
          starts_at: '2026-12-08 16:00:00-03',
          ends_at: '2026-12-08 16:30:00-03',
          cancel_reason: null,
          status: 'COMPLETED',
          user_id: users[2].id,
          barbershop_id: barbershops[0].id,
          service_id: services[0].id,
          professional_id: professionals[0].id,
          created_at: now,
          updated_at: now
        }
      ], { transaction })
    })
  },

  async down(queryInterface, Sequelize) {
    return queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.bulkDelete('appointments', null, { transaction })
      await queryInterface.bulkDelete('blocks', null, { transaction })
      await queryInterface.bulkDelete('professional_services', null, { transaction })
      await queryInterface.bulkDelete('business_hours', null, { transaction })
      await queryInterface.bulkDelete('services', null, { transaction })
      await queryInterface.bulkDelete('professionals', null, { transaction })
      await queryInterface.bulkDelete('barbershops', null, { transaction })
      await queryInterface.bulkDelete('users', null, { transaction })
    })
  }
};
