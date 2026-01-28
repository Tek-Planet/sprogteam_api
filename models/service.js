'use strict'
const { Model } = require('sequelize')
module.exports = (sequelize, DataTypes) => {
 class Service extends Model {
  /**
   * Helper method for defining associations.
   * This method is not a part of Sequelize lifecycle.
   * The `models/index` file will call this method automatically.
   */
  static associate(models) {
   // define association here
  }
 }
 Service.init(
  {
   ServiceID: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true,
   },
   ServiceName: DataTypes.STRING,
   ServiceNameDK: DataTypes.STRING,
   ServiceNameFra: DataTypes.STRING,
   OnWeb: { type: DataTypes.BOOLEAN, defaultValue: false },
   LanguageRequire: DataTypes.BOOLEAN,
   ServiceNameGer: DataTypes.STRING,
   ServiceNameSpa: DataTypes.STRING,
   ServiceNameAra: DataTypes.STRING,
  },
  {
   sequelize,
   modelName: 'Service',
  }
 )
 return Service
}
