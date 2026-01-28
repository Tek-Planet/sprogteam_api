var config = require('../dbconfig')
const sql = require('mssql')
const table_name = 'Document'

// fetch single request
async function getDocs(userId) {
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`SELECT * FROM ${table_name}
    WHERE userId = '${userId}'
      `)
  let msg
  if (query.recordsets[0].length > 0) msg = 'success'
  else msg = 'no record found'
  return {
   code: 200,
   msg,
   data: query.recordsets[0],
  }
 } catch (error) {
  // console.log(error);
  return {
   code: 304,
   msg: 'failed',
  }
 }
}

// add record for register
async function addDoc(body) {
 //    note date created will be added if the system does not auto addd it
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`INSERT INTO ${table_name}
                  (url, docType, status, documentID, userId)
                  VALUES ('${body.url}', '${body.docType}',  'pending', '${body.documentID}', '${body.userId}' )`)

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
 getDocs,
 addDoc,
}
