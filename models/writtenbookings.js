'use strict'
const { Model } = require('sequelize')
module.exports = (sequelize, DataTypes) => {
 class WrittenBookings extends Model {
  /**
   * Helper method for defining associations.
   * This method is not a part of Sequelize lifecycle.
   * The `models/index` file will call this method automatically.
   */
  static associate(models) {
   // define association here
  }
 }
 WrittenBookings.init(
  {
   Id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true,
   },
   OrderNumber: DataTypes.STRING,
   CreateDate: DataTypes.DATE,
   CreateByUser: DataTypes.STRING,
   Deadline: DataTypes.DATE,
   LanguageFrom: DataTypes.INTEGER,
   LanguageTo: DataTypes.INTEGER,
   InterpreterId: DataTypes.STRING,
   CompanyName: DataTypes.STRING,
   Salaryinterpreter: DataTypes.FLOAT,
   PriceCustomer: DataTypes.FLOAT,
   Files: DataTypes.STRING,
   interpreterPay: DataTypes.BOOLEAN,
   InvoiceNumber: DataTypes.INTEGER,
   CustomerPay: DataTypes.BOOLEAN,
   BellaStatus: DataTypes.BOOLEAN,
   Status: DataTypes.INTEGER,
  },
  {
   sequelize,
   modelName: 'WrittenBookings',
   timestamps: false,
  }
 )
 return WrittenBookings
}
