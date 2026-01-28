'use strict'
const { Model } = require('sequelize')
module.exports = (sequelize, DataTypes) => {
 class AspNetUsers extends Model {
  /**
   * Helper method for defining associations.
   * This method is not a part of Sequelize lifecycle.
   * The `models/index` file will call this method automatically.
   */
  static associate(models) {
   // define association here
  }
 }
 AspNetUsers.init(
  {
   Id: DataTypes.UUID,
   FirstName: DataTypes.STRING,
   LastName: DataTypes.STRING,
   Adresse: DataTypes.STRING,
   Zipcode: DataTypes.INTEGER,
   City: DataTypes.STRING,
   GenderId: DataTypes.INTEGER,
   ProfilePicture: DataTypes.STRING,
   CompanyName: DataTypes.STRING,
   interpreter: DataTypes.BOOLEAN,
   Rekvirant: DataTypes.BOOLEAN,
   AllowContactPerson: DataTypes.BOOLEAN,
   AllowRekvirant: DataTypes.BOOLEAN,
   ContactPerson: DataTypes.BOOLEAN,
   CustoemrLeader: DataTypes.BOOLEAN,
   CVR: DataTypes.STRING,
   EAN: DataTypes.STRING,
   DeparmentId: DataTypes.INTEGER,
   Discriminator: DataTypes.STRING,
   CPR: DataTypes.DATE,
   LastNumberCPr: DataTypes.INTEGER,
   KontoReg: DataTypes.INTEGER,
   KontoNummer: DataTypes.STRING,
   UserName: DataTypes.STRING,
   NormalizedUserName: DataTypes.STRING,
   Email: DataTypes.STRING,
   NormalizedEmail: DataTypes.STRING,
   EmailConfirmed: DataTypes.BOOLEAN,
   PasswordHash: DataTypes.STRING,
   SecurityStamp: DataTypes.STRING,
   ConcurrencyStamp: DataTypes.STRING,
   PhoneNumber: DataTypes.STRING,
   PhoneNumberConfirmed: DataTypes.BOOLEAN,
   TwoFactorEnabled: DataTypes.BOOLEAN,
   LockoutEnd: DataTypes.DATE,
   LockoutEnabled: DataTypes.BOOLEAN,
   AccessFailedCount: DataTypes.INTEGER,
   AdvertisingProtection: DataTypes.STRING,
   Commune: DataTypes.STRING,
   CompanyStatus: DataTypes.STRING,
   PaymentTogether: DataTypes.BOOLEAN,
   PaymentPrTask: DataTypes.BOOLEAN,
   EmailLeader: DataTypes.BOOLEAN,
   About: DataTypes.STRING,
   Rating: DataTypes.FLOAT,
   Ratingnumber: DataTypes.INTEGER,
   Online: DataTypes.STRING,
   Corrdinates: DataTypes.STRING,
   CreateAt: DataTypes.DATE,
   LastSeen: DataTypes.DATE,
   State: DataTypes.STRING,
   AccountStatus: DataTypes.STRING,
   Available: DataTypes.BOOLEAN,
   OnlinePresece: DataTypes.STRING,
   InActive: DataTypes.BOOLEAN,
   CreateByapp: DataTypes.BOOLEAN,
   MunicipalTasks: DataTypes.BOOLEAN,
   PricesCatogeriID: DataTypes.INTEGER,
   SubCompanyID: DataTypes.INTEGER,
   Country: DataTypes.STRING,
   CategoryId: DataTypes.INTEGER,
   Ankestyelsen: DataTypes.BOOLEAN,
   Lawyer: DataTypes.BOOLEAN,
   PaymentId: DataTypes.STRING,
   CanBook: DataTypes.BOOLEAN,
   Writtentask: DataTypes.BOOLEAN,
   CountryID: DataTypes.INTEGER,
  },
  {
   sequelize,
   modelName: 'AspNetUsers',
   timestamps: false,
  }
 )
 return AspNetUsers
}
