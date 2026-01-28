var config = require('../dbconfig')
const sql = require('mssql')
const table_name_favourite = 'FavoritModel'
const table_name = 'AspNetUsers'

// fetch single request
async function getFavourites(userId) {
 let result = []
 try {
  let pool = await sql.connect(config)
  let query = await pool
   .request()
   .query(
    `SELECT * FROM ${table_name_favourite} WHERE CustomerName  = '${userId}' `
   )

  let msg
  let rst = query.recordsets[0]
  if (rst.length > 0) {
   msg = 'success'
   // loop through the user table and get the record of the interpreter in the favourite list
   for (let i = 0; i < rst.length; i++) {
    let query2 = await pool.request().query(`
          SELECT ${table_name}.About, ${table_name}.AccountStatus, ${table_name}.City, ${table_name}.State,  ${table_name}.Adresse, ${table_name}.ProfilePicture,
          ${table_name}.Email, ${table_name}.FirstName, ${table_name}.GenderId, ${table_name}.Id,  ${table_name}.LastName, 
          ${table_name}.LastSeen, ${table_name}.PhoneNumber,  ${table_name}.Rating, ${table_name}.RatingNumber, ${table_name}.Country,
          ${table_name}.UserName, ${table_name}.Zipcode, ${table_name}.CreateAt, ${table_name}.interpreter, ${table_name}.Online,
          ${table_name}.MunicipalTasks, ${table_name}.CategoryId,
          ${table_name}.Available, ${table_name}.DeparmentId,
          EmployeeSalery.Phonevideo,  EmployeeSalery.Attendance, EmployeeSalery.KmPrice
          FROM  ${table_name} 
          LEFT JOIN EmployeeSalery ON ${table_name}.UserName = EmployeeSalery.UserName
          WHERE Id  = '${rst[i].Interpreter}' `)
    // if a match is found for the current loop item then add it to list

    if (query2.recordset.length > 0) {
     let info = query2.recordsets[0][0]
     if (info.ProfilePicture !== null) {
      info.ProfilePicture = Buffer.from(info.ProfilePicture, 'binary').toString(
       'base64'
      )
      info.ProfilePicture = `data:image/png;base64,${info.ProfilePicture}`
     } else {
      info.ProfilePicture = 'default'
     }

     result.push(info)
    }
   }
  } else msg = 'no record found'

  return result
 } catch (error) {
  console.log(error)
  throw new Error('connectivity error')
 }
}

// add record for register
async function addFavourites(order) {
 console.log(order, 'rating body')
 //    note date created will be added if the system does not auto addd it
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`SELECT * FROM ${table_name_favourite}
    WHERE CustomerName  = '${order.customerIdId}' AND Interpreter = '${order.Interpreter}'
   `)
  let msg
  // check if user has friends.

  if (query.recordsets[0].length > 0) {
   msg = 'already exist'
  } else {
   let query2 = await pool.request().query(`INSERT INTO ${table_name_favourite}
                  (CustomerName,  Interpreter, CreateDate )
                  VALUES ('${order.customerIdId}', '${order.Interpreter}', CAST(N'${order.CreateDate}' AS DateTime2))`)

   if (query2.rowsAffected[0] === 1) msg = 'success'
   else msg = 'error'
  }
  return msg
 } catch (err) {
  console.log(err)
  throw new Error('connectivity error')
 }
}

async function deleteFavourite(userId, interpreterId) {
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`DELETE FROM  ${table_name_favourite}
              WHERE 
              CustomerName = '${userId}'
              AND
              Interpreter =  '${interpreterId}'
              `)
  let msg
  if (query.rowsAffected[0] === 0) msg = 'no match found'
  else msg = 'Deleted'
  return msg
 } catch (err) {
  throw new Error('connectivity error')
 }
}

module.exports = {
 getFavourites: getFavourites,
 addFavourites: addFavourites,
 deleteFavourite: deleteFavourite,
}
