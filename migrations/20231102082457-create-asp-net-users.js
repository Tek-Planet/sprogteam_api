'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('AspNetUsers', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      Id: {
        type: Sequelize.UUID
      },
      FirstName: {
        type: Sequelize.STRING
      },
      LastName: {
        type: Sequelize.STRING
      },
      Adresse: {
        type: Sequelize.STRING
      },
      Zipcode: {
        type: Sequelize.INTEGER
      },
      City: {
        type: Sequelize.STRING
      },
      GenderId: {
        type: Sequelize.INTEGER
      },
      ProfilePicture: {
        type: Sequelize.STRING
      },
      CompanyName: {
        type: Sequelize.STRING
      },
      interpreter: {
        type: Sequelize.BOOLEAN
      },
      Rekvirant: {
        type: Sequelize.BOOLEAN
      },
      AllowContactPerson: {
        type: Sequelize.BOOLEAN
      },
      AllowRekvirant: {
        type: Sequelize.BOOLEAN
      },
      ContactPerson: {
        type: Sequelize.BOOLEAN
      },
      CustoemrLeader: {
        type: Sequelize.BOOLEAN
      },
      CVR: {
        type: Sequelize.STRING
      },
      EAN: {
        type: Sequelize.STRING
      },
      DeparmentId: {
        type: Sequelize.INTEGER
      },
      Discriminator: {
        type: Sequelize.STRING
      },
      CPR: {
        type: Sequelize.DATE
      },
      LastNumberCPr: {
        type: Sequelize.INTEGER
      },
      KontoReg: {
        type: Sequelize.INTEGER
      },
      KontoNummer: {
        type: Sequelize.STRING
      },
      UserName: {
        type: Sequelize.STRING
      },
      NormalizedUserName: {
        type: Sequelize.STRING
      },
      Email: {
        type: Sequelize.STRING
      },
      NormalizedEmail: {
        type: Sequelize.STRING
      },
      EmailConfirmed: {
        type: Sequelize.BOOLEAN
      },
      PasswordHash: {
        type: Sequelize.STRING
      },
      SecurityStamp: {
        type: Sequelize.STRING
      },
      ConcurrencyStamp: {
        type: Sequelize.STRING
      },
      PhoneNumber: {
        type: Sequelize.STRING
      },
      PhoneNumberConfirmed: {
        type: Sequelize.BOOLEAN
      },
      TwoFactorEnabled: {
        type: Sequelize.BOOLEAN
      },
      LockoutEnd: {
        type: Sequelize.DATE
      },
      LockoutEnabled: {
        type: Sequelize.BOOLEAN
      },
      AccessFailedCount: {
        type: Sequelize.INTEGER
      },
      AdvertisingProtection: {
        type: Sequelize.STRING
      },
      Commune: {
        type: Sequelize.STRING
      },
      CompanyStatus: {
        type: Sequelize.STRING
      },
      PaymentTogether: {
        type: Sequelize.BOOLEAN
      },
      PaymentPrTask: {
        type: Sequelize.BOOLEAN
      },
      EmailLeader: {
        type: Sequelize.BOOLEAN
      },
      About: {
        type: Sequelize.STRING
      },
      Rating: {
        type: Sequelize.FLOAT
      },
      Ratingnumber: {
        type: Sequelize.INTEGER
      },
      Online: {
        type: Sequelize.STRING
      },
      Corrdinates: {
        type: Sequelize.STRING
      },
      CreateAt: {
        type: Sequelize.DATE
      },
      LastSeen: {
        type: Sequelize.DATE
      },
      State: {
        type: Sequelize.STRING
      },
      AccountStatus: {
        type: Sequelize.STRING
      },
      Available: {
        type: Sequelize.BOOLEAN
      },
      OnlinePresece: {
        type: Sequelize.STRING
      },
      InActive: {
        type: Sequelize.BOOLEAN
      },
      CreateByapp: {
        type: Sequelize.BOOLEAN
      },
      MunicipalTasks: {
        type: Sequelize.BOOLEAN
      },
      PricesCatogeriID: {
        type: Sequelize.INTEGER
      },
      SubCompanyID: {
        type: Sequelize.INTEGER
      },
      Country: {
        type: Sequelize.STRING
      },
      CategoryId: {
        type: Sequelize.INTEGER
      },
      Ankestyelsen: {
        type: Sequelize.BOOLEAN
      },
      Lawyer: {
        type: Sequelize.BOOLEAN
      },
      PaymentId: {
        type: Sequelize.STRING
      },
      CanBook: {
        type: Sequelize.BOOLEAN
      },
      Writtentask: {
        type: Sequelize.BOOLEAN
      },
      CountryID: {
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
    await queryInterface.dropTable('AspNetUsers');
  }
};