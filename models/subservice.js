'use strict'
const { Model } = require('sequelize')
module.exports = (sequelize, DataTypes) => {
 class SubService extends Model {
  /**
   * Helper method for defining associations.
   * This method is not a part of Sequelize lifecycle.
   * The `models/index` file will call this method automatically.
   */
  static associate(models) {
   // define association here
  }
 }
 SubService.init(
  {
   SubServiceID: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true,
   },
   ServiceId: DataTypes.INTEGER,
   SubServiceName: DataTypes.STRING,
   SubServiceNameDK: DataTypes.STRING,
  },
  {
   sequelize,
   modelName: 'SubService',
   timestamps: false,
   tableName: 'SubServices',
  }
 )
 return SubService
}
