'use strict'
/** @type {import('sequelize-cli').Migration} */
module.exports = {
 async up(queryInterface, Sequelize) {
  await queryInterface.createTable('QuotesDetail', {
   id: {
    allowNull: false,
    autoIncrement: true,
    primaryKey: true,
    type: Sequelize.INTEGER,
   },
   QuoteId: {
    type: Sequelize.INTEGER,
   },
   Comment: {
    type: Sequelize.STRING,
   },
   Price: {
    type: Sequelize.FLOAT,
   },
   UserId: {
    type: Sequelize.STRING,
   },
   DeadlineDate: {
    type: Sequelize.DATE,
   },
   DeadlineTime: {
    type: Sequelize.TIME,
   },
   CurrencyId: {
    type: Sequelize.INTEGER,
   },
   CreateDate: {
    type: Sequelize.DATE,
   },
   createdAt: {
    allowNull: false,
    type: Sequelize.DATE,
   },
   updatedAt: {
    allowNull: false,
    type: Sequelize.DATE,
   },
  })
 },
 async down(queryInterface, Sequelize) {
  await queryInterface.dropTable('QuotesDetail')
 },
}
