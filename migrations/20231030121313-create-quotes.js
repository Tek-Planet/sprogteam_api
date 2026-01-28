'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Quotes', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      QuoteID: {
        type: Sequelize.INTEGER
      },
      ClientId: {
        type: Sequelize.STRING
      },
      TranslatorId: {
        type: Sequelize.STRING
      },
      Title: {
        type: Sequelize.STRING
      },
      DeadlineDate: {
        type: Sequelize.DATE
      },
      ServiceId: {
        type: Sequelize.INTEGER
      },
      EstimatedBudget: {
        type: Sequelize.DOUBLE
      },
      Descriptions: {
        type: Sequelize.TEXT
      },
      QuoteFile: {
        type: Sequelize.STRING
      },
      FromLanguageId: {
        type: Sequelize.INTEGER
      },
      ToLanguageId: {
        type: Sequelize.INTEGER
      },
      TaskId: {
        type: Sequelize.INTEGER
      },
      QuoteStatusId: {
        type: Sequelize.INTEGER
      },
      IsActive: {
        type: Sequelize.BOOLEAN
      },
      CreateBy: {
        type: Sequelize.STRING
      },
      CreateDate: {
        type: Sequelize.DATE
      },
      UpdateBy: {
        type: Sequelize.STRING
      },
      UpdateDate: {
        type: Sequelize.DATE
      },
      GID: {
        type: Sequelize.INTEGER
      },
      TranslatorServiceChargePer: {
        type: Sequelize.DOUBLE
      },
      TranslatorServiceChargeAmount: {
        type: Sequelize.DOUBLE
      },
      TranslatorAmount: {
        type: Sequelize.DOUBLE
      },
      TotalAmount: {
        type: Sequelize.DOUBLE
      },
      IsPaymentPaid: {
        type: Sequelize.BOOLEAN
      },
      PaymentTransactionId: {
        type: Sequelize.STRING
      },
      DeadlineNewDate: {
        type: Sequelize.DATE
      },
      VerificationFile: {
        type: Sequelize.STRING
      },
      CustomerServiceChargePer: {
        type: Sequelize.DOUBLE
      },
      CustomerServiceChargeAmount: {
        type: Sequelize.DOUBLE
      },
      CustomerAmount: {
        type: Sequelize.DOUBLE
      },
      AcceptAmount: {
        type: Sequelize.DOUBLE
      },
      DeadlineTime: {
        type: Sequelize.DATE
      },
      DeadlineNewTime: {
        type: Sequelize.DATE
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
    await queryInterface.dropTable('Quotes');
  }
};