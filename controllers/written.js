const { WrittenBookings } = require('../models')
const { Op } = require('sequelize')
const table_name = 'WrittenBookings'
var config = require('../dbconfig')
const sql = require('mssql')

async function createBooking(req, res) {
 try {
  const booking = req.body

  let result = await WrittenBookings.create(booking)

  return res.status(201).json(result)
 } catch (error) {
  console.log('error creating booking ', error)
  return res.status(500).json({
   message: error,
  })
 }
}

async function getMyBookings(req, res) {
 const { Email } = res?.locals

 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`
     SELECT 
        Id, 
        OrderNumber, 
        CreateDate, 
        CreateByUser, 
        Deadline, 
        LanguageFrom, 
        LanguageTo,
        InterpreterId, 
        CompanyName,
        Status,
        Files,
        LanguagesFrom.LanguagesName AS FromLanguageName,
        LanguagesTo.LanguagesName AS ToLanguageName
     FROM ${table_name} 
     LEFT JOIN Languages AS LanguagesFrom ON ${table_name}.LanguageFrom = LanguagesFrom.LanguagesID
     LEFT JOIN Languages AS LanguagesTo ON ${table_name}.LanguageTo = LanguagesTo.LanguagesID
     WHERE ${table_name}.CreateByUser = '${Email}'
  `)

  let data = query.recordsets[0]

  return res.status(200).json(data)
 } catch (err) {
  console.log(err)
  return res.status(500).json({
   message: err,
  })
 }
}

async function updateBooking(req, res) {
 try {
  const body = req.body

  const Id = req.body.Id
  const [count, [updatedRecord]] = await WrittenBookings.update(body, {
   where: {
    Id: Id,
   },
   returning: true, // This option returns the updated record
  })
  if (count > 0 && updatedRecord) {
   // The update was successful, and updatedRecord contains the updated data
   res.status(200).json(updatedRecord)
  } else {
   // No records were updated
   res.status(404).json({
    message: 'Record not found or not updated',
    error: true,
   })
  }
 } catch (error) {
  console.log(error)
  res.status(500).json({
   message: error,
   error: true,
  })
 }
}

module.exports = {
 createBooking,
 getMyBookings,
 updateBooking,
}
