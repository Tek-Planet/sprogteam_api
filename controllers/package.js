var config = require('../dbconfig')
const sql = require('mssql')
const table_name = 'GiGPackages'

async function addPackage(order) {
 //    note date created will be added if the system does not auto addd it
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`INSERT INTO ${table_name}
                  (GID, name, description,  PPPrice, PVPrice,  PAPrice,  PWPrice,  delivery,  
                  duration, type, wordcount, revision, proofreading, formatting,
                  styling, subtitling)
                  VALUES (${order.GID}, '${order.name}', '${order.description}', 
                  ${order.PPPrice},  ${order.PVPrice},   ${order.PAPrice},  ${order.PWPrice}, 
                  ${order.delivery},'${order.duration}', '${order.type}',   '${order.wordcount}',  
                  '${order.revision}',  ${order.proofreading},  ${order.formatting},
                  ${order.styling},  ${order.subtitling} )`)

  let msg
  if (query.rowsAffected[0] === 1) {
   msg = 'success'
  } else msg = 'error'
  return {
   code: 201,
   msg: msg,
  }
 } catch (err) {
  console.log(err)
  return {
   code: 304,
   msg: 'failed',
  }
 }
}

async function editPackage(order) {
 //    note date created will be added if the system does not auto addd it
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`UPDATE ${table_name} SET
                  name = '${order.name}', 
                  description = '${order.description}',  
                  PPPrice = ${order.PPPrice},
                  PVPrice =   ${order.PVPrice},  
                  PAPrice = ${order.PAPrice},  
                  delivery  =  ${order.delivery},  
                  duration = '${order.duration}', 
                  type = '${order.type}', 
                  wordcount = '${order.wordcount}', 
                  revision = '${order.revision}', 
                  proofreading =  ${order.proofreading}, 
                  formatting =  ${order.formatting},
                  styling =  ${order.styling}, 
                  subtitling = ${order.subtitling}
                  WHERE PID = ${order.PID} `)
  let msg
  if (query.rowsAffected[0] === 1) {
   msg = 'success'
  } else msg = 'error'
  return {
   code: 201,
   msg: msg,
  }
 } catch (err) {
  console.log(err)
  return {
   code: 304,
   msg: 'failed',
  }
 }
}

module.exports = {
 addPackage,
 editPackage,
}
