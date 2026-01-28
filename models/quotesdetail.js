'use strict'
const { Model } = require('sequelize')
module.exports = (sequelize, DataTypes) => {
 class QuotesDetail extends Model {
  /**
   * Helper method for defining associations.
   * This method is not a part of Sequelize lifecycle.
   * The `models/index` file will call this method automatically.
   */
  static associate(models) {
   // define association here
   QuotesDetail.belongsTo(models.AspNetUsers, {
    as: 'user',
    foreignKey: 'userId',
   })
  }
 }
 QuotesDetail.init(
  {
   QuoteDetailId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true,
   },
   QuoteId: DataTypes.INTEGER,
   Comment: DataTypes.STRING,
   Price: DataTypes.FLOAT,
   UserId: DataTypes.STRING,
   DeadlineDate: DataTypes.DATE,
   DeadlineTime: DataTypes.TIME,
   CurrencyId: DataTypes.INTEGER,
   CreateDate: DataTypes.DATE,
  },
  {
   sequelize,
   modelName: 'QuotesDetail',
   tableName: 'QuotesDetail',
   timestamps: false,
  }
 )
 return QuotesDetail
}
