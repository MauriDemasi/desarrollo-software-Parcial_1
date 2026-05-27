import { sequelize } from '../config/database.js';

export default {
  up: async () => {
    const queryInterface = sequelize.getQueryInterface();
    await queryInterface.bulkInsert('Camas', [
      {
        numero: 'C-01',
        estado: 'libre',
        fechaOcupacion: null,
        salaId: 1,
        pacienteId: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        numero: 'C-02',
        estado: 'ocupada',
        fechaOcupacion: '2024-05-20',
        salaId: 1,
        pacienteId: 2,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  down: async () => {
    const queryInterface = sequelize.getQueryInterface();
    await queryInterface.bulkDelete('Camas', null, {});
  }
};
