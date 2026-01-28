var config = require('../dbconfig')
const sql = require('mssql')
const table_name = 'Rate'

// fetch single request
async function getRatings(req, res) {
 const { userId } = req.params

 try {
  let pool = await sql.connect(config)
  let query = await pool.request()
   .query(`SELECT ${table_name}.RateId, ${table_name}.BookingId, ${table_name}.CustomerName, ${table_name}.InterpretorID,
   ${table_name}.RekvirantId, ${table_name}.CreateDate, ${table_name}.Remark,  ${table_name}.Stars, 
   AspNetUsers.City,  AspNetUsers.State,  AspNetUsers.FirstName,  
   AspNetUsers.ProfilePicture
   FROM  ${table_name}
   LEFT JOIN   AspNetUsers  ON ${table_name}.RekvirantId =  AspNetUsers.Id
   WHERE InterpretorID = '${userId}'
   ORDER BY CreateDate DESC
      `)
  var result = []

  if (query.recordsets[0].length > 0) {
   const response = query.recordsets[0]

   for (let rating of response) {
    if (rating.ProfilePicture !== null) {
     rating.ProfilePicture = Buffer.from(
      rating.ProfilePicture,
      'binary'
     ).toString('base64')
     rating.ProfilePicture = `data:image/png;base64,${rating.ProfilePicture}`
    } else {
     rating.ProfilePicture = 'default'
    }
    result.push(rating)
   }
  }

  res.status(200).json(result)
 } catch (error) {
  console.log(error)
  res.status(500).json({
   message: 'error occured while fetching gig',
   error: error,
  })
 }
}

// add record for register
async function addRating(rating) {
 //    note date created will be added if the system does not auto addd it

 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`INSERT INTO ${table_name}
      (BookingId, InterpretorID, CustomerName, RekvirantId,  InterpreterNoShow, InterpreterToLate, InterpreterLanguage,
        InterpreterBehavior, InterpreterNoAnswerPhone, worngLanguage, wrongInterpreterName, wrongGender, 
        ServiceOk, changeOfBooking, BookingOK, BookingOkDissatisfield, Stars, Remark, CitizenNoshow, userHyerID)

      VALUES ( ${rating.BookingId}, '${rating.InterpretorID}', '${rating.CustomerName}', '${rating.RekvirantId}', 
      ${rating.InterpreterNoShow}, ${rating.InterpreterToLate},  ${rating.InterpreterLanguage},  ${rating.InterpreterBehavior},
      ${rating.InterpreterNoAnswerPhone},  ${rating.worngLanguage},    ${rating.wrongInterpreterName}, ${rating.wrongGender}, 
      ${rating.ServiceOk},  ${rating.changeOfBooking},  ${rating.BookingOK},  ${rating.BookingOkDissatisfield},  ${rating.Stars},
      '${rating.Remark}',  ${rating.CitizenNoshow},  '${rating.RekvirantId}' 
      
            
      )`)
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

async function addcolumn() {
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(
   `
--INSERT INTO AuthorisedCustomers (userId)
--VALUES ('273059a0-6f11-4fd6-9a64-298b2db041bf')

--ALTER TABLE [dbo].[RequestModel] ADD
--[Country] [nvarchar](250) NULL


 
--WHERE BookingID = 5874



--DELETE  FROM BookingModel WHERE InterpreterID = 'Anonym'  

      

UPDATE 
--SELECT * FROM
--Tokens
BookingModel
--AspNetUsers  
SET 
--SET LockoutEnabled = 1
--DateTimeStart =	'2025-10-31T18:40:00.000Z',
--DateTimeEnd =	'2025-10-30T20:40:00.000Z',
StatusNameId = 1
--0d71d44c-36be-4f43-a474-d9b9d2b82cba
--InterpreterID = '61838752-2709-4822-9323-e55600a96d0d', StatusNameId = 1
--GenderId = 0

WHERE 
--Email = 'oluwabishefiu@gmail.com'
--INACTIVE = 1


 --AND

BookingID = 27

--UPDATE GIGs
--SELECT  * FROM FavoritModel
--WHERE ID = 4

 --ALTER TABLE [dbo].[GIGs] ADD
 --[languageName] [nvarchar](250) NULL

  --CREATE TABLE Token (
  --ID int IDENTITY (1,1) PRIMARY KEY,
  --userId varchar(255),
  --token varchar(255) )

        `
  )
  var result = []
  let msg

  if (query.recordsets[0].length > 0) {
   result = query.recordsets[0]
   msg = 'success'
  } else msg = 'no record found'
  return {
   code: 200,
   msg,
   result,
  }
 } catch (err) {
  console.log(err)
  return {
   code: 404,
   msg: 'failed',
  }
 }
}

async function removecolumn() {
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(
   `
   DELETE  FROM tokens WHERE userId = 'undefined'  
   
   `
  )
  var result = []
  let msg

  if (query.recordsets[0].length > 0) {
   result = query.recordsets[0]
   msg = 'success'
  } else msg = 'no record found'
  return {
   code: 200,
   msg,
   result,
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
 getRatings: getRatings,
 addRating: addRating,
 addcolumn: addcolumn,
 removecolumn: removecolumn,
}
