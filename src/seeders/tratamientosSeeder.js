import { sequelize } from '../config/database.js';

export default {
  up: async () => {
    const queryInterface = sequelize.getQueryInterface();
    await queryInterface.bulkInsert('Tratamientos', [
      {
        descripcion: 'Paracetamol 500mg cada 8hs',
        fecha: '2024-05-26',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        descripcion: 'Reposo absoluto por 48hs',
        fecha: '2024-05-26',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  down: async () => {
    const queryInterface = sequelize.getQueryInterface();
    await queryInterface.bulkDelete('Tratamientos', null, {});
  }
};
