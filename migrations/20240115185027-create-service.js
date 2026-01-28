'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Services', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      ServiceID: {
        type: Sequelize.INTEGER
      },
      ServiceName: {
        type: Sequelize.STRING
      },
      ServiceNameDK: {
        type: Sequelize.STRING
      },
      ServiceNameFra: {
        type: Sequelize.STRING
      },
      OnWeb: {
        type: Sequelize.BOOLEAN
      },
      ServiceNameGer: {
        type: Sequelize.STRING
      },
      ServiceNameSpa: {
        type: Sequelize.STRING
      },
      ServiceNameAra: {
        type: Sequelize.STRING
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Services');
  }
};