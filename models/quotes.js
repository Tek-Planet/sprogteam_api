'use strict'
const { Model } = require('sequelize')
module.exports = (sequelize, DataTypes) => {
 class Quotes extends Model {
  /**
   * Helper method for defining associations.
   * This method is not a part of Sequelize lifecycle.
   * The `models/index` file will call this method automatically.
   */
  static associate(models) {
   // define association here
  }
 }
 Quotes.init(
  {
   QuoteID: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true,
   },
   ClientId: DataTypes.STRING,
   TranslatorId: DataTypes.STRING,
   Title: DataTypes.STRING,
   DeadlineDate: DataTypes.DATE,
   ServiceId: DataTypes.INTEGER,
   EstimatedBudget: DataTypes.DOUBLE,
   Descriptions: DataTypes.TEXT,
   QuoteFile: DataTypes.STRING,
   FromLanguageId: DataTypes.INTEGER,
   ToLanguageId: DataTypes.INTEGER,
   SubServiceId: DataTypes.INTEGER,
   QuoteStatusId: DataTypes.INTEGER,
   IsActive: DataTypes.BOOLEAN,
   CreateBy: DataTypes.STRING,
   CreateDate: DataTypes.DATE,
   UpdateBy: DataTypes.STRING,
   UpdateDate: DataTypes.DATE,
   GID: DataTypes.INTEGER,
   TranslatorServiceChargePer: DataTypes.DOUBLE,
   TranslatorServiceChargeAmount: DataTypes.DOUBLE,
   TranslatorAmount: DataTypes.DOUBLE,
   TotalAmount: DataTypes.DOUBLE,
   IsPaymentPaid: DataTypes.BOOLEAN,
   PaymentTransactionId: DataTypes.STRING,
   DeadlineNewDate: DataTypes.DATE,
   VerificationFile: DataTypes.STRING,
   CustomerServiceChargePer: DataTypes.DOUBLE,
   CustomerServiceChargeAmount: DataTypes.DOUBLE,
   CustomerAmount: DataTypes.DOUBLE,
   AcceptAmount: DataTypes.DOUBLE,
   DeadlineTime: DataTypes.DATE,
   DeadlineNewTime: DataTypes.DATE,
   CurrencyId: DataTypes.INTEGER,
   IsAnonymous: DataTypes.BOOLEAN,
  },
  {
   sequelize,
   modelName: 'Quotes',
   timestamps: false,
  }
 )
 return Quotes
}
