import { sequelize } from '../config/database.js';

export default {
  up: async () => {
    const queryInterface = sequelize.getQueryInterface();
    await queryInterface.bulkInsert('Medicos', [
      {
        matricula: 'M-5544',
        nombre: 'Dr. Gregory House',
        especialidad: 'Diagnóstico',
        telefono: '555-HOUSE',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        matricula: 'M-3322',
        nombre: 'Dra. Lisa Cuddy',
        especialidad: 'Endocrinología',
        telefono: '555-CUDDY',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  down: async () => {
    const queryInterface = sequelize.getQueryInterface();
    await queryInterface.bulkDelete('Medicos', null, {});
  }
};
