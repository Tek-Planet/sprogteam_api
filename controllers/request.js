var config = require('../dbconfig')
const sql = require('mssql')
const tbl_name = 'RequestModel'
const table_name = 'BookingModel'

async function getMyRequests(userId) {
 let result = []
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`SELECT *
      from ${tbl_name} 
      WHERE CreateBy = '${userId}' 
      ORDER BY BookingID DESC `)
  let msg
  const rst = query.recordsets[0]
  if (rst.length > 0) {
   msg = 'success'
   for (let request of rst) {
    // get the translator basic details
    let query2 = await pool.request()
     .query(`SELECT RM.TranslatorId, RM.BookingID, RM.Comment,
        ANU.About, ANU.AccountStatus, ANU.City, ANU.State,  ANU.Adresse, CONVERT(VARCHAR(MAX), ANU.ProfilePicture) AS ProfilePicture,
        ANU.Email, ANU.FirstName, ANU.GenderId, ANU.Id,  ANU.LastName, 
        ANU.LastSeen, ANU.PhoneNumber,  ANU.Rating, ANU.RatingNumber, 
        ANU.UserName, ANU.Zipcode, ANU.CreateAt, ANU.interpreter, ANU.Online,
        ES.Phonevideo,  ES.Attendance, ES.KmPrice
        FROM ResponseModel RM
        LEFT JOIN AspNetUsers ANU
        ON ANU.Id = RM.TranslatorId
        LEFT JOIN EmployeeSalery ES
        ON ANU.UserName = ES.UserName
        WHERE BookingID  = ${request.BookingID}
        `)

    var tempUsers = query2.recordsets[0]
    let query3,
     users = []

    // loop through the trans list and get corresponding languages
    if (tempUsers.length > 0) {
     for (let tempUser of tempUsers) {
      query3 = await pool.request()
       .query(`SELECT UserLanguage.LanguageName AS value, Languages.LanguagesName AS label, PoliceApprove  FROM UserLanguage
          LEFT JOIN Languages ON UserLanguage.LanguageName = Languages.LanguagesID
          WHERE UserLanguage.InterpreterId  = '${tempUser.Id}'`)
      if (query3.recordset.length > 0) {
       let user = tempUser
       user.languages = query3.recordsets[0]
       users.push(user)
      }
     }
    }

    // if a match is found for the current loop item then add it to list
    let info = {
     request,
     users,
    }
    result.push({
     info,
    })
   }
  } else msg = 'no record found'
  return {
   code: 200,
   msg,
   result,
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

//
async function getRequests(userId, country) {
 try {
  let pool = await sql.connect(config)
  let query = await pool.request()
   .query(`SELECT  ${table_name}.BookingID, ${table_name}.OrdreNumber, ${table_name}.CreateDate, ${table_name}.CreateBy, ${table_name}.BellStatus,
    ${table_name}.DateTimeStart, ${table_name}.DateTimeEnd, ${table_name}.TaskTypeId, ${table_name}.ToLanguageID,
    ${table_name}.FromLanguageID, ${table_name}.InterpreterID, ${table_name}.CompanyName, ${table_name}.DepartmentID,
    ${table_name}.CitizenName, ${table_name}.CitizonPhone, ${table_name}.Remark, ${table_name}.VideoApi,
    ${table_name}.InterpreterSalary, ${table_name}.PricesCustomer, ${table_name}.kmTilTask, ${table_name}.Address,
    ${table_name}.Duration,  ${table_name}.Tfare,  ${table_name}.TfareCustomer, ${table_name}.StatusNameId AS StatusName,  
    ${table_name}.RateStatus, ${table_name}.BookingForSelf, ${table_name}.InterpreterSalaryPending, ${table_name}.RequirePolice,
    L.LanguagesName AS ToLanguageName
    from ${table_name} 
    LEFT JOIN Languages L 
    ON ${table_name}.ToLanguageID = L.LanguagesID
    LEFT JOIN RequestModel R
    ON ${table_name}.BookingID = R.BookingID
    LEFT JOIN UserLanguage UL
    ON ${table_name}.ToLanguageID = UL.LanguageName
    WHERE R.Status = 'Pending' 
    AND
    R.Country = '${country}'
    AND
    ${table_name}.ToLanguageID = UL.LanguageName
    AND
    UL.InterpreterId = '${userId}'
    AND
    ${table_name}.DateTimeStart > CURRENT_TIMESTAMP

    ORDER BY BookingID DESC`)
  let msg
  if (query.recordsets[0].length > 0) msg = 'success'
  else msg = 'no record found'
  return {
   code: 200,
   msg,
   result: query.recordsets[0],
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

// update status
async function updateStatus(status, BookingID) {
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`UPDATE  ${tbl_name}  SET 
      Status =  '${status}' 
      WHERE 
      BookingID = ${BookingID}
      `)
  let msg
  if (query.rowsAffected[0] === 1) msg = 'success'
  else msg = 'error'
  return {
   code: 201,
   msg: msg,
  }
 } catch (error) {
  return {
   code: 404,
   msg: 'failed',
   error,
  }
 }
}

// delete bookings
async function deleteBooking(column, userId) {
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`DELETE FROM  ${tbl_name}
    WHERE ${column} = '${userId}' `)
  let msg
  if (query.rowsAffected[0] === 0) msg = 'no match found'
  else msg = 'Deleted'
  return {
   code: 200,
   msg,
  }
 } catch (err) {
  return {
   code: 404,
   msg: 'Unable to delete',
  }
 }
}

// add a booking request
async function addRequest(order) {
 //    note date created will be added if the system does not auto addd it

 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`INSERT INTO ${tbl_name}
                  (CreateBy, BookingID, Status, LanguagesID, Country)
                  VALUES ('${order.CreateBy}',  ${order.BookingID}, 'Pending',  ${order.LanguagesID}, 
                  '${order.Country}')`)

  let msg
  if (query.rowsAffected[0] === 1) msg = 'success'
  else msg = 'error'
  return {
   code: 201,
   msg: msg,
  }
 } catch (error) {
  return {
   code: 404,
   msg: 'failed',
   error,
  }
 }
}

module.exports = {
 getMyRequests: getMyRequests,
 getRequests: getRequests,
 updateStatus: updateStatus,
 deleteBooking: deleteBooking,
 addRequest: addRequest,
}
