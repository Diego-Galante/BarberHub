// scripts/playground.js: consultas de estudo com o Sequelize (rode com: node scripts/playground.js)
require('dotenv').config();
const { Op } = require('sequelize');
const { sequelize, User, Barbershop, Professional, Service, Appointment } = require('../src/models');

const br = (data) => data.toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' });

(async () => {
    sequelize.options.logging = false;
    try {
        const barbershops = await Barbershop.findAll({ include: User, order: [['name', 'ASC']] })
        barbershops.map(b => console.log(`${b.name} - dono: ${b.User.name}`));

        const twoBlack = barbershops.find((bs) => bs.name === 'TwoBlack');
        const twoBlackInfo = await Barbershop.findByPk(twoBlack.id, { include: { model: Professional, include: Service } })
        twoBlackInfo.Professionals.forEach(professional => {
            const vet = professional.Services.map(service => service.name).join(',')
            console.log(`${professional.name} - ${vet}`);

        })

        const intervalAppointments = await Appointment.findAll({ where: { startsAt: { [Op.gte]: '2026-12-10T00:00:00-03:00', [Op.lt]: '2027-01-01T00:00:00-03:00' } }, order: [['starts_at', 'ASC']] })
        intervalAppointments.map(appointment => console.log(`${br(appointment.startsAt)} - ${appointment.status}`));

        const countActiveProfessionals = await Professional.count({ where: { active: { [Op.eq]: true } } });
        console.log(countActiveProfessionals);

        const userSelected = await User.findOne({ where: { name: { [Op.eq]: "Claudio" } } })
        const appointmentsClient = await Appointment.findAll({ where: { userId: { [Op.eq]: userSelected.id } }, include: [{ model: Professional }, { model: Service }], order: [['starts_at', 'DESC']] });
        appointmentsClient.map(ap => {
            console.log(`${br(ap.startsAt)} | ${ap.status} | ${ap.Service.name} com ${ap.Professional.name}`);

        })

        console.log();

        const professionalSelected = await Professional.findOne({ where: { name: { [Op.eq]: "Carlos" } } })
        const appointmentsProfessional = await Appointment.findAll({ where: { professionalId: { [Op.eq]: professionalSelected.id } }, include: [{ model: Professional }, { model: Service }], order: [['starts_at', 'ASC']] });
        appointmentsProfessional.map(ap => {
            console.log(`${br(ap.startsAt)} | ${ap.status} | ${ap.Service.name} com ${ap.Professional.name}`);

        })

    } catch (e) {
        console.log('ERRO:', e.name, '-', e.message);
    } finally {
        await sequelize.close();
    }
})();