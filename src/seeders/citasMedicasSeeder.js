import { sequelize } from '../config/database.js';

export default {
  up: async () => {
    const queryInterface = sequelize.getQueryInterface();
    await queryInterface.bulkInsert('Citas_Medicas', [
      {
        fecha: '2024-06-01',
        hora: '10:00:00',
        motivoConsulta: 'Revision general',
        diagnostico: null,
        estado: 'pendiente',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        fecha: '2024-05-25',
        hora: '14:30:00',
        motivoConsulta: 'Dolor de cabeza',
        diagnostico: 'Migraña leve',
        estado: 'realizada',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  down: async () => {
    const queryInterface = sequelize.getQueryInterface();
    await queryInterface.bulkDelete('Citas_Medicas', null, {});
  }
};
