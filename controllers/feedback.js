var config = require('../dbconfig')
const sql = require('mssql')
const table_name = 'FeedBack'

// fetch single request
async function getFeedBack(Id) {
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`SELECT * FROM ${table_name}
    WHERE BookingId = '${Id}'
    ORDER BY createdAt DESC
      `)

  let msg
  if (query.recordsets[0].length > 0) msg = 'success'
  else msg = 'no record found'
  return {
   code: 200,
   msg,
   result: query.recordsets[0],
  }
 } catch (error) {
  // console.log(error);
  return {
   code: 404,
   msg: 'failed',
  }
 }
}

// add record for register
async function addFeedBack(order) {
 //    note date created will be added if the system does not auto addd it
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`INSERT INTO ${table_name}
                  (Title, Body, BookingId, CreatedAt)
                  VALUES ('${order.title}', '${order.details}', ${order.bookindID},
                  '${order.createdAt}')`)

  let msg
  if (query.rowsAffected[0] === 1) msg = 'success'
  else msg = 'error'
  return {
   code: 201,
   msg: msg,
  }
 } catch (err) {
  console.log(err)
  return {
   code: 404,
   msg: 'failed',
  }
 }
}

module.exports = {
 getFeedBack,
 addFeedBack,
}
