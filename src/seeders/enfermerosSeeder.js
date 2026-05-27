import { sequelize } from '../config/database.js';

export default {
  up: async () => {
    const queryInterface = sequelize.getQueryInterface();
    await queryInterface.bulkInsert('Enfermeros', [
      {
        legajo: 'E-001',
        nombre: 'Enfermera Joy',
        telefono: '555-JOY1',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        legajo: 'E-002',
        nombre: 'Enfermera Joy 2',
        telefono: '555-JOY2',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  down: async () => {
    const queryInterface = sequelize.getQueryInterface();
    await queryInterface.bulkDelete('Enfermeros', null, {});
  }
};
