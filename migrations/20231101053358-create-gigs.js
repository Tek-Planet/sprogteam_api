'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Gigs', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      ID: {
        type: Sequelize.INTEGER
      },
      title: {
        type: Sequelize.STRING
      },
      languageID: {
        type: Sequelize.INTEGER
      },
      description: {
        type: Sequelize.TEXT
      },
      faq: {
        type: Sequelize.TEXT
      },
      imgOne: {
        type: Sequelize.STRING
      },
      imgTwo: {
        type: Sequelize.STRING
      },
      imgThree: {
        type: Sequelize.STRING
      },
      status: {
        type: Sequelize.STRING
      },
      userId: {
        type: Sequelize.STRING
      },
      checkPhone: {
        type: Sequelize.BOOLEAN
      },
      checkVideo: {
        type: Sequelize.BOOLEAN
      },
      checkAttendance: {
        type: Sequelize.BOOLEAN
      },
      checkWritten: {
        type: Sequelize.BOOLEAN
      },
      service: {
        type: Sequelize.STRING
      },
      serviceId: {
        type: Sequelize.INTEGER
      },
      languageName: {
        type: Sequelize.STRING
      },
      toLanguageName: {
        type: Sequelize.STRING
      },
      toLanguageID: {
        type: Sequelize.INTEGER
      },
      ActualCost: {
        type: Sequelize.FLOAT
      },
      CreateDate: {
        type: Sequelize.DATE
      },
      isActive: {
        type: Sequelize.BOOLEAN
      },
      isDelete: {
        type: Sequelize.BOOLEAN
      },
      TaskId: {
        type: Sequelize.INTEGER
      },
      CurrencyId: {
        type: Sequelize.INTEGER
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
    await queryInterface.dropTable('Gigs');
  }
};