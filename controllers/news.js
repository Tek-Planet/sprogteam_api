var config = require('../dbconfig')
const sql = require('mssql')
const table_name = 'NewsModel'

// fetch single request
async function getNews(column) {
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`SELECT * FROM ${table_name}
    WHERE ${column} = 1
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
async function addNews(order) {
 //    note date created will be added if the system does not auto addd it
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`INSERT INTO ${table_name}
                  (Heading, Body )
                  VALUES ('${order.heading}', '${order.body}')`)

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

async function getRules(req, res) {
 const { column } = req.params

 const { Id, isInterpreter } = res?.locals
 const subQuery = isInterpreter ? ' onlyInterpreter = 1' : ' onlyCustomer =  1'
 try {
  let pool = await sql.connect(config)
  let query = await pool.request()
   .query(`SELECT title AS label, description AS value FROM HandbookInterpreter
    WHERE ${column} = 1 AND ${subQuery}
   
      `)

  return res.status(200).json(query.recordsets[0])
 } catch (error) {
  console.log(error)
  return res.status(500).json({
   message: error,
  })
 }
}

module.exports = {
 getNews: getNews,
 addNews: addNews,
 getRules: getRules,
}
