'use strict'
const { Model } = require('sequelize')
module.exports = (sequelize, DataTypes) => {
 class BookingModel extends Model {
  /**
   * Helper method for defining associations.
   * This method is not a part of Sequelize lifecycle.
   * The `models/index` file will call this method automatically.
   */
  static associate(models) {
   // define association here
  }
 }
 BookingModel.init(
  {
   BookingID: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true,
   },
   OrdreNumber: DataTypes.STRING,
   CreateDate: DataTypes.DATE,
   CreateBy: DataTypes.STRING,
   DateTimeStart: DataTypes.DATE,
   DateTimeEnd: DataTypes.DATE,
   TaskTypeId: DataTypes.INTEGER,
   FromLanguageID: DataTypes.INTEGER,
   ToLanguageID: DataTypes.INTEGER,
   InterpreterID: DataTypes.STRING,
   CompanyName: DataTypes.STRING,
   DepartmentID: DataTypes.INTEGER,
   RekvirantID: DataTypes.STRING,
   CitizenName: DataTypes.STRING,
   Skills: DataTypes.STRING,
   OtherAdress: DataTypes.STRING,
   MessageToCitizenPhone: DataTypes.BOOLEAN,
   MessageToCitizen: DataTypes.STRING,
   CitizonPhone: DataTypes.STRING,
   Remark: DataTypes.STRING,
   RemarkBell: DataTypes.STRING,
   BellStatus: DataTypes.INTEGER,
   FakturaNumber: DataTypes.STRING,
   StatusNameId: DataTypes.INTEGER,
   MsgToContactPerson: DataTypes.STRING,
   MsgToRekvirantfromContact: DataTypes.STRING,
   GenderID: DataTypes.INTEGER,
   VideoApi: DataTypes.STRING,
   InterpreterSalary: DataTypes.DECIMAL,
   PricesCustomer: DataTypes.DECIMAL,
   RemarkAdmin: DataTypes.STRING,
   InterPay: DataTypes.BOOLEAN,
   InterPayDate: DataTypes.DATE,
   RateStatus: DataTypes.BOOLEAN,
   CreateByApp: DataTypes.BOOLEAN,
   KmtilTask: DataTypes.STRING,
   Tfare: DataTypes.DECIMAL,
   TfareCustomer: DataTypes.DECIMAL,
   userInterpreterID: DataTypes.STRING,
   userHyerID: DataTypes.STRING,
   BookingForSelf: DataTypes.BOOLEAN,
   InterpreterSalaryPending: DataTypes.STRING,
   Address: DataTypes.STRING,
   Duration: DataTypes.STRING,
   RequirePolice: DataTypes.BOOLEAN,
   SelectedUniq: DataTypes.BOOLEAN,
   SubCompanyID: DataTypes.STRING,
   IsBookingCompleted: DataTypes.INTEGER,
   Attachment: DataTypes.STRING,
   ServiceId: DataTypes.INTEGER,
   OfferStage: DataTypes.STRING,
   RowVersion: DataTypes.INTEGER,
  },
  {
   sequelize,
   modelName: 'BookingModel',
   tableName: 'BookingModel',
   timestamps: false,
  }
 )
 return BookingModel
}
