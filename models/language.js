'use strict'
const { Model } = require('sequelize')
module.exports = (sequelize, DataTypes) => {
 class Language extends Model {
  /**
   * Helper method for defining associations.
   * This method is not a part of Sequelize lifecycle.
   * The `models/index` file will call this method automatically.
   */
  static associate(models) {
   // define association here
  }
 }
 Language.init(
  {
   LanguagesID: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true,
   },
   LanguagesName: DataTypes.STRING,
   FlagCode: DataTypes.STRING,
   AllowedOnWeb: DataTypes.BOOLEAN,
   LanguagesNameEng: DataTypes.STRING,
  },
  {
   sequelize,
   modelName: 'Language',
   tableName: 'Languages',
   timestamps: false,
  }
 )
 return Language
}
