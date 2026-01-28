var config = require('../dbconfig')
const sql = require('mssql')
const table_name = 'Availability'

// fetch single request
async function getDays(userId) {
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`SELECT *
    FROM ${table_name} WHERE InterpreterId =  '${userId}' `)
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
   code: 500,
   msg: 'failed',
   error,
  }
 }
}

async function getDaysByDate(userId, theDate) {
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`SELECT *
    FROM ${table_name} WHERE InterpreterId =  '${userId}' AND Day = '${theDate}' `)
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
   code: 500,
   msg: 'failed',
   result: [],
  }
 }
}

async function addRemoveDay(data) {
 try {
  let pool = await sql.connect(config)
  // Get user data
  let query = await pool.request().query(`SELECT * FROM ${table_name} 
       WHERE InterpreterId  = '${data.InterpreterId}' AND Day = '${data.Day}'
      `)
  let msg
  // check if user has friends.

  if (query.recordsets[0].length > 0) {
   // delete the record
   query = await pool.request().query(`DELETE FROM ${table_name} 
       WHERE InterpreterId  = '${data.InterpreterId}' AND Day = '${data.Day}'
      `)
   if (query.rowsAffected[0] > 0) msg = 'Deleted'
  } else {
   let query2 = await pool.request().query(`INSERT INTO ${table_name} 
      (InterpreterId, Day)
       VALUES  (  '${data.InterpreterId}', '${data.Day}' ) `)

   // console.log("qury", query2);
   if (query2.rowsAffected[0] === 1) msg = 'success'
   else msg = 'error'
  }

  return {
   code: 201,
   msg: msg,
  }
 } catch (error) {
  console.log(error)
  return {
   code: 404,
   msg: 'failed',
  }
 }
}

module.exports = {
 addRemoveDay,
 getDays,
 getDaysByDate,
}
