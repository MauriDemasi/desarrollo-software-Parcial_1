import { sequelize } from '../config/database.js';

export default {
  up: async () => {
    const queryInterface = sequelize.getQueryInterface();
    await queryInterface.bulkInsert('EnfermeroPorSala', [
      {
        enfermeroId: 1,
        salaId: 1,
        turno: 'mañana',
        horaInicio: '06:00:00',
        horaFin: '14:00:00',
        fechaInicio: '2024-01-01',
        fechaFin: null,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        enfermeroId: 2,
        salaId: 2,
        turno: 'tarde',
        horaInicio: '14:00:00',
        horaFin: '22:00:00',
        fechaInicio: '2024-01-01',
        fechaFin: null,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  down: async () => {
    const queryInterface = sequelize.getQueryInterface();
    await queryInterface.bulkDelete('EnfermeroPorSala', null, {});
  }
};
