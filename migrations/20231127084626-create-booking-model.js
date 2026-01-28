'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('BookingModels', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      BookingID: {
        type: Sequelize.INTEGER
      },
      OrdreNumber: {
        type: Sequelize.STRING
      },
      CreateDate: {
        type: Sequelize.DATE
      },
      CreateBy: {
        type: Sequelize.STRING
      },
      DateTimeStart: {
        type: Sequelize.DATE
      },
      DateTimeEnd: {
        type: Sequelize.DATE
      },
      TaskTypeId: {
        type: Sequelize.INTEGER
      },
      FromLanguageID: {
        type: Sequelize.INTEGER
      },
      ToLanguageID: {
        type: Sequelize.INTEGER
      },
      InterpreterID: {
        type: Sequelize.STRING
      },
      CompanyName: {
        type: Sequelize.STRING
      },
      DepartmentID: {
        type: Sequelize.INTEGER
      },
      RekvirantID: {
        type: Sequelize.STRING
      },
      CitizenName: {
        type: Sequelize.STRING
      },
      Skills: {
        type: Sequelize.STRING
      },
      OtherAdress: {
        type: Sequelize.STRING
      },
      MessageToCitizenPhone: {
        type: Sequelize.BOOLEAN
      },
      MessageToCitizen: {
        type: Sequelize.STRING
      },
      CitizonPhone: {
        type: Sequelize.STRING
      },
      Remark: {
        type: Sequelize.STRING
      },
      RemarkBell: {
        type: Sequelize.STRING
      },
      BellStatus: {
        type: Sequelize.INTEGER
      },
      FakturaNumber: {
        type: Sequelize.STRING
      },
      StatusNameId: {
        type: Sequelize.INTEGER
      },
      MsgToContactPerson: {
        type: Sequelize.STRING
      },
      MsgToRekvirantfromContact: {
        type: Sequelize.STRING
      },
      GenderID: {
        type: Sequelize.INTEGER
      },
      VideoApi: {
        type: Sequelize.STRING
      },
      InterpreterSalary: {
        type: Sequelize.DECIMAL
      },
      PricesCustomer: {
        type: Sequelize.DECIMAL
      },
      RemarkAdmin: {
        type: Sequelize.STRING
      },
      InterPay: {
        type: Sequelize.BOOLEAN
      },
      InterPayDate: {
        type: Sequelize.DATE
      },
      RateStatus: {
        type: Sequelize.BOOLEAN
      },
      CreateByApp: {
        type: Sequelize.BOOLEAN
      },
      KmtilTask: {
        type: Sequelize.STRING
      },
      Tfare: {
        type: Sequelize.DECIMAL
      },
      TfareCustomer: {
        type: Sequelize.DECIMAL
      },
      userInterpreterID: {
        type: Sequelize.STRING
      },
      userHyerID: {
        type: Sequelize.STRING
      },
      BookingForSelf: {
        type: Sequelize.BOOLEAN
      },
      InterpreterSalaryPending: {
        type: Sequelize.STRING
      },
      Address: {
        type: Sequelize.STRING
      },
      Duration: {
        type: Sequelize.STRING
      },
      RequirePolice: {
        type: Sequelize.BOOLEAN
      },
      SelectedUniq: {
        type: Sequelize.BOOLEAN
      },
      SubCompanyID: {
        type: Sequelize.STRING
      },
      IsBookingCompleted: {
        type: Sequelize.INTEGER
      },
      File: {
        type: Sequelize.STRING
      },
      Attachment: {
        type: Sequelize.STRING
      },
      ServiceId: {
        type: Sequelize.INTEGER
      },
      OfferStage: {
        type: Sequelize.STRING
      },
      RowVersion: {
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
    await queryInterface.dropTable('BookingModels');
  }
};