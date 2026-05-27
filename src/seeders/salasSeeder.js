import { sequelize } from '../config/database.js';

export default {
  up: async () => {
    const queryInterface = sequelize.getQueryInterface();
    await queryInterface.bulkInsert('Salas', [
      {
        nombre: 'Sala A - Piso 1',
        departamentoId: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        nombre: 'Sala B - Piso 1',
        departamentoId: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        nombre: 'Sala Kids - Piso 2',
        departamentoId: 2,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        nombre: 'Guardia A',
        departamentoId: 3,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  down: async () => {
    const queryInterface = sequelize.getQueryInterface();
    await queryInterface.bulkDelete('Salas', null, {});
  }
};
