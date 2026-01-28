var config = require('../dbconfig')
const sql = require('mssql')
const table_name = 'Tokens'

async function addToken(data) {
 //  console.log(data)
 try {
  let pool = await sql.connect(config)
  // Get user data
  if (data.userId === undefined || data.userId === 'undefined') {
   return
  }
  let query = await pool.request().query(`SELECT * FROM ${table_name}
       WHERE userId  = '${data.userId}' AND token = '${data.token}'
      `)
  let msg

  if (query.recordsets[0].length > 0) {
   msg = 'already exist'
  } else {
   let query2 = await pool.request().query(`INSERT INTO ${table_name}
      (token, userId)
       VALUES  ( '${data.token}', '${data.userId}') `)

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

async function getTokens(userId) {
 var tokens = []
 try {
  // do not send out notifcation if userId is undefind
  if (userId === undefined || userId === 'undefined') {
   return tokens
  }
  let pool = await sql.connect(config)
  let query = await pool.request().query(`SELECT token from ${table_name}
        WHERE userId = '${userId}'`)

  if (query.recordsets[0].length > 0) {
   query.recordsets[0].forEach((doc) => {
    tokens.push(doc.token)
   })
  }

  return tokens
 } catch (error) {
  console.log(error)
  return tokens
 }
}

module.exports = {
 addToken,
 getTokens,
}
