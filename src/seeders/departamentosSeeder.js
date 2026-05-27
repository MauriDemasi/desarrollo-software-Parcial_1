import { sequelize } from '../config/database.js';

export default {
  up: async () => {
    const queryInterface = sequelize.getQueryInterface();
    await queryInterface.bulkInsert('Departamentos', [
      {
        nombre: 'Cardiología',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        nombre: 'Pediatría',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        nombre: 'Urgencias',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        nombre: 'Traumatología',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  down: async () => {
    const queryInterface = sequelize.getQueryInterface();
    await queryInterface.bulkDelete('Departamentos', null, {});
  }
};
