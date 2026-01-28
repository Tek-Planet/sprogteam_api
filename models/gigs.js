'use strict'
const { Model } = require('sequelize')
module.exports = (sequelize, DataTypes) => {
 class Gigs extends Model {
  /**
   * Helper method for defining associations.
   * This method is not a part of Sequelize lifecycle.
   * The `models/index` file will call this method automatically.
   */
  static associate(models) {
   Gigs.belongsTo(models.AspNetUsers, {
    as: 'user',
    foreignKey: 'userId',
   })

   Gigs.hasOne(models.Language, {
    foreignKey: 'LanguagesID',
    sourceKey: 'languageID',
    as: 'FromLanguage',
   })

   Gigs.hasOne(models.Language, {
    foreignKey: 'LanguagesID',
    sourceKey: 'toLanguageID',
    as: 'ToLanguage',
   })

   Gigs.hasOne(models.Service, {
    foreignKey: 'ServiceID',
    sourceKey: 'serviceId',
    as: 'Service',
   })

   Gigs.hasOne(models.SubService, {
    foreignKey: 'SubServiceID',
    sourceKey: 'SubServiceId',
    as: 'SubService',
   })
  }
 }
 Gigs.init(
  {
   ID: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true,
   },
   title: DataTypes.STRING,
   languageID: DataTypes.INTEGER,
   description: DataTypes.TEXT,
   faq: DataTypes.TEXT,
   imgOne: DataTypes.STRING,
   imgTwo: DataTypes.STRING,
   imgThree: DataTypes.STRING,
   status: DataTypes.STRING,
   userId: DataTypes.STRING,
   checkPhone: DataTypes.BOOLEAN,
   checkVideo: DataTypes.BOOLEAN,
   checkAttendance: DataTypes.BOOLEAN,
   checkWritten: DataTypes.BOOLEAN,
   serviceId: DataTypes.INTEGER,
   toLanguageID: DataTypes.INTEGER,
   ActualCost: DataTypes.FLOAT,
   CreateDate: DataTypes.STRING,
   isActive: DataTypes.BOOLEAN,
   isDelete: DataTypes.BOOLEAN,
   CurrencyId: DataTypes.INTEGER,
   SubServiceId: DataTypes.INTEGER,
  },
  {
   sequelize,
   modelName: 'Gigs',
   timestamps: false,
  }
 )
 return Gigs
}
