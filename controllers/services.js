var config = require('../dbconfig')
const sql = require('mssql')

// fetch single request
async function getSkills() {
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`SELECT  ServiceId AS value, 
    SkillsName AS label
    FROM SkillsModel`)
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

async function addService(data) {
 try {
  let pool = await sql.connect(config)
  // Get user data
  let query = await pool.request().query(`SELECT * FROM UserService
       WHERE InterpreterId  = '${data.InterpreterId}' AND ServiceId = ${data.ServiceId}
      `)
  let msg
  // check if user has friends.

  if (query.recordsets[0].length > 0) {
   msg = 'already exist'
  } else {
   let query2 = await pool.request().query(`INSERT INTO UserService
      (ServiceId, InterpreterId)
       VALUES  ( ${data.ServiceId}, '${data.InterpreterId}' ) `)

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

async function delService(InterpreterId, ServiceId) {
 try {
  let pool = await sql.connect(config)
  // Get user data

  // we delete
  let query = await pool.request().query(`DELETE FROM  UserService
      WHERE InterpreterId  = '${InterpreterId}' AND ServiceId = ${ServiceId}
              `)
  if (query.rowsAffected[0] === 0) msg = 'no match found'
  else msg = 'success'

  return {
   code: 201,
   msg: msg,
  }
 } catch (error) {
  console.log(error)
  return {
   code: 404,
   msg: 'failed',
   error,
  }
 }
}

async function getSubServices(req, res) {
 try {
  const { serviceId = '' } = req.query

  let pool = await sql.connect(config)
  let query = `SELECT ServiceId, SubServiceId AS value,
     SubServiceName AS label,  SubServiceName AS title,
     SubServiceNameDK AS labeldk,  SubServiceNameDK AS titledk
     FROM SubServices`

  if (serviceId !== '') {
   query += ` WHERE  ServiceId = ${serviceId}`
  }

  let queryResult = await pool.request().query(query)
  return res.status(200).json(queryResult.recordsets[0])
 } catch (error) {
  console.log(error, 'error here o')
  return res.status(500).json({
   message: error,
   error: true,
  })
 }
}

async function getServices() {
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`SELECT ServiceId AS value, 
    ServiceName AS label,
    ServiceNameDK AS labeldk
    FROM services
    ORDER BY ServiceName `)

  return query.recordsets[0]
 } catch (error) {
  console.log('service replated error', error)
  throw new Error('Error getting serives')
 }
}

async function getInterpreterServices(req, res) {
 const { Id } = res?.locals

 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`
    SELECT Services.ServiceId AS value, 
    Services.ServiceName AS label,
    services.ServiceNameDK AS labeldk,
    services.LanguageRequire
    FROM Services
    LEFT JOIN UserService ON Services.ServiceId = UserService.ServiceId
    WHERE UserService.InterpreterId = '${Id}'`)

  return res.status(200).json(query.recordsets[0])
 } catch (error) {
  console.log(error)
  return res.status(500).json({
   message: error,
  })
 }
}

async function getServiceCharge(req, res) {
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`
     SELECT * FROM ServiceCharges 
    `)
  return res.status(200).json(query.recordsets[0][0])
 } catch (error) {
  console.log(error)
  return res.status(500).json({
   message: error,
  })
 }
}

module.exports = {
 getSkills,
 addService,
 delService,
 getSubServices,
 getServices,
 getInterpreterServices,
 getServiceCharge,
}
