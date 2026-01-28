'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('WrittenBookings', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      Id: {
        type: Sequelize.INTEGER
      },
      OrderNumber: {
        type: Sequelize.STRING
      },
      CreateDate: {
        type: Sequelize.DATE
      },
      CreateByUser: {
        type: Sequelize.STRING
      },
      Deadline: {
        type: Sequelize.DATE
      },
      LanguageFrom: {
        type: Sequelize.INTEGER
      },
      LanguageTo: {
        type: Sequelize.INTEGER
      },
      InterpreterId: {
        type: Sequelize.STRING
      },
      CompanyName: {
        type: Sequelize.STRING
      },
      Salaryinterpreter: {
        type: Sequelize.FLOAT
      },
      PriceCustomer: {
        type: Sequelize.FLOAT
      },
      Files: {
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
    await queryInterface.dropTable('WrittenBookings');
  }
};