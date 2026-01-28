var config = require('../dbconfig')
const sql = require('mssql')
const { getGigsByServiceId } = require('./gig')
const { getInterpreterSkills } = require('./skills')
const { accountDeleteMail } = require('./mail')
const { AspNetUsers } = require('../models')

// tabel name
const table_name = 'AspNetUsers'
// fetch single request
async function getUser(userId) {
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().input('input_parameter', sql.VarChar, userId)
   .query(`SELECT * from  ${table_name}   
      where Id = @input_parameter OR
      Email = @input_parameter`)

  let msg
  let query2
  let result

  if (query.recordsets[0].length > 0) {
   const res = query.recordsets[0][0]
   // console.log(res)
   if (res.interpreter || res.interpreter === 1) {
    query2 = await pool.request()
     .query(`SELECT ${table_name}.About, ${table_name}.AccountStatus,  ${table_name}.City, ${table_name}.State, ${table_name}.Adresse, ${table_name}.Available, ${table_name}.ProfilePicture,  
        ${table_name}.Email, ${table_name}.FirstName, ${table_name}.GenderId, ${table_name}.Id, ${table_name}.LastName, 
        ${table_name}.LastSeen, ${table_name}.PhoneNumber,  ${table_name}.Rating, ${table_name}.RatingNumber, ${table_name}.Country,
        ${table_name}.UserName, ${table_name}.Zipcode, ${table_name}.CreateAt, ${table_name}.interpreter, ${table_name}.Online, ${table_name}.MunicipalTasks,
        ${table_name}.CPR AS DOB, ${table_name}.KontoNummer, ${table_name}.LockoutEnabled, ${table_name}.CategoryId,${table_name}.PaymentId, ${table_name}.DeparmentId,
        ${table_name}.InActive,
        EmployeeSalery.Phonevideo,  EmployeeSalery.Attendance,EmployeeSalery.KmPrice, 
        EmployeeContract.ContractID,
        AspNetRoles.Name AS Role
        FROM  ${table_name} 
        LEFT JOIN EmployeeSalery ON ${table_name}.UserName = EmployeeSalery.UserName
        LEFT JOIN EmployeeContract ON ${table_name}.Id = EmployeeContract.EmployeeID
        LEFT JOIN AspNetUserRoles ON ${table_name}.Id = AspNetUserRoles.UserId
        LEFT JOIN AspNetRoles ON AspNetUserRoles.RoleId = AspNetRoles.Id
        WHERE ${table_name}.Id =  '${userId}' OR
        ${table_name}.Email =  '${userId}'
        `)

    let query3 = await pool.request()
     .query(`SELECT UserLanguage.LanguageName AS value, Languages.LanguagesName AS label, PoliceApprove, UserLanguageId  FROM UserLanguage
        LEFT JOIN Languages ON UserLanguage.LanguageName = Languages.LanguagesID
        WHERE UserLanguage.InterpreterId = '${res.Id}' OR UserLanguage.InterpreterId = '${res.Email}'`)

    let query4 = await pool.request()
     .query(`SELECT SkillsModel.SkillsId AS value, SkillsModel.SkillsName AS label FROM EmployeeSkills
      LEFT JOIN SkillsModel ON EmployeeSkills.SkillsId = SkillsModel.SkillsId
      WHERE EmployeeSkills.InterpreterId = '${res.Id}' OR EmployeeSkills.InterpreterId = '${res.Email}'`)

    let query5 = await pool.request()
     .query(`SELECT UserService.ServiceId AS value, Services.ServiceName AS label FROM UserService
    LEFT JOIN Services ON UserService.ServiceId = Services.ServiceID
    WHERE UserService.InterpreterId = '${res.Id}' OR UserService.InterpreterId = '${res.Email}'`)

    result = query2.recordsets[0][0]

    // console.log(result.ProfilePicture)

    result.languages = query3.recordsets[0]
    result.skills = query4.recordsets[0]
    result.services = query5.recordsets[0]

    if (result.ProfilePicture !== null) {
     result.ProfilePicture = Buffer.from(
      result.ProfilePicture,
      'binary'
     ).toString('base64')
     result.ProfilePicture = `data:image/png;base64,${result.ProfilePicture}`
    } else {
     result.ProfilePicture = 'default'
    }
   } else {
    query2 = await pool.request()
     .query(`SELECT  ${table_name}.City, ${table_name}.State, ${table_name}.Adresse, ${table_name}.ProfilePicture,
            ${table_name}.Email, ${table_name}.FirstName, ${table_name}.GenderId, ${table_name}.Id, ${table_name}.LastName, 
            ${table_name}.LastSeen, ${table_name}.PhoneNumber,
            ${table_name}.UserName, ${table_name}.Zipcode, ${table_name}.CreateAt, ${table_name}.interpreter, ${table_name}.Online,  ${table_name}.MunicipalTasks, ${table_name}.Country,
            ${table_name}.CompanyStatus,  ${table_name}.EAN,  ${table_name}.CVR,  ${table_name}.CPR AS DOB, ${table_name}.CompanyName, ${table_name}.LockoutEnabled,${table_name}.DeparmentId,
            CustomerPriceModel.VideoPhoneprice,  CustomerPriceModel.AttendancePrice,  CustomerPriceModel.KmPrice,
            AspNetRoles.Name AS Role

            FROM  ${table_name} 
            LEFT JOIN CustomerPriceModel ON ${table_name}.CompanyName = CustomerPriceModel.CompanyName
            LEFT JOIN AspNetUserRoles ON ${table_name}.Id = AspNetUserRoles.UserId
            LEFT JOIN AspNetRoles ON AspNetUserRoles.RoleId = AspNetRoles.Id

            WHERE ${table_name}.Id = '${userId}' OR
            ${table_name}.Email = '${userId}'
    `)

    result = query2.recordsets[0][0]
    if (result.ProfilePicture !== null) {
     result.ProfilePicture = Buffer.from(
      result.ProfilePicture,
      'binary'
     ).toString('base64')
     result.ProfilePicture = `data:image/png;base64,${result.ProfilePicture}`
    } else {
     result.ProfilePicture = 'default'
    }
   }
  }

  if (!result) throw new Error('user not found')

  return result
 } catch (error) {
  console.log(error)
  throw new Error('connectivity error')
 }
}

async function getInterpreter(userId) {
 try {
  let pool = await sql.connect(config)

  let msg
  let info

  let res = await pool.request()
   .query(`SELECT ${table_name}.About, ${table_name}.AccountStatus,  ${table_name}.City, ${table_name}.State, ${table_name}.Adresse, ${table_name}.Available, ${table_name}.ProfilePicture,  
        ${table_name}.Email, ${table_name}.FirstName, ${table_name}.GenderId, ${table_name}.Id, ${table_name}.LastName, 
        ${table_name}.LastSeen, ${table_name}.PhoneNumber,  ${table_name}.Rating, ${table_name}.RatingNumber, ${table_name}.Country,
        ${table_name}.UserName, ${table_name}.Zipcode, ${table_name}.CreateAt, ${table_name}.interpreter, ${table_name}.Online, ${table_name}.MunicipalTasks,
        ${table_name}.CPR AS DOB, ${table_name}.KontoNummer, ${table_name}.LockoutEnabled, ${table_name}.CategoryId,${table_name}.PaymentId,${table_name}.DeparmentId,
        EmployeeSalery.Phonevideo,  EmployeeSalery.Attendance,EmployeeSalery.KmPrice
        FROM  ${table_name} 
        LEFT JOIN EmployeeSalery ON ${table_name}.UserName = EmployeeSalery.UserName
        WHERE ${table_name}.Id =  '${userId}' OR
        ${table_name}.Email =  '${userId}'
        `)

  info = res.recordsets[0][0]

  var skills = await getInterpreterSkills(info.Id, info.Email)

  info.skills = skills.result

  if (info.ProfilePicture !== null) {
   info.ProfilePicture = Buffer.from(info.ProfilePicture, 'binary').toString(
    'base64'
   )
   info.ProfilePicture = `data:image/png;base64,${info.ProfilePicture}`
  } else {
   info.ProfilePicture = 'default'
  }

  msg = 'success'

  return {
   code: 200,
   msg,
   info,
  }
 } catch (error) {
  console.log(error)
  throw new Error('connectivity error')
 }
}

async function getDetails(userId) {
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().input('input_parameter', sql.VarChar, userId)
   .query(`SELECT 
        ${table_name}.City, ${table_name}.State, ${table_name}.Adresse,   
        ${table_name}.Email, ${table_name}.FirstName, ${table_name}.GenderId, ${table_name}.Id,
        ${table_name}.LastName, 
        ${table_name}.PhoneNumber, ${table_name}.Country,
        ${table_name}.UserName, ${table_name}.Zipcode,
        ${table_name}.interpreter
        from  ${table_name}   
      where Id = @input_parameter OR
      Email = @input_parameter`)

  let msg
  let result = null
  if (query.recordsets[0].length > 0) {
   result = query.recordsets[0][0]
   msg = 'success'
  } else {
   msg = 'no record founds'
  }
  return {
   code: 200,
   msg,
   result,
  }
 } catch (error) {
  throw error
 }
}

async function getDetailsByBookingId(bookingId) {
 try {
  let pool = await sql.connect(config)
  let query = await pool
   .request()
   .input('input_parameter', sql.VarChar, bookingId).query(`SELECT   
        ${table_name}.Email, 
        ${table_name}.interpreter, BookingModel.InterpreterID
        from  BookingModel   
      LEFT JOIN ${table_name}  ON BookingModel.InterpreterID = ${table_name}.Id
      where BookingID = @input_parameter`)

  let msg
  let result = null
  if (query.recordsets[0].length > 0) {
   result = query.recordsets[0][0]
   msg = 'success'
  } else {
   msg = 'no record founds'
  }
  return {
   code: 200,
   msg,
   result,
  }
 } catch (error) {
  throw new Error('connectivity error')
 }
}

// search
async function searchTranslators(country, languageId) {
 let subQuery =
  country === 'Denmark'
   ? `(${table_name}.Country IS NULL OR ${table_name}.Country = '${country}')`
   : `${table_name}.Country = '${country}'`

 let languageJoin = '' // Initialize languageJoin as an empty string

 if (languageId.length > 0) {
  // Check if languageId has a length greater than 0
  languageJoin = `INNER JOIN UserLanguage ON ${table_name}.Id = UserLanguage.InterpreterId OR ${table_name}.Email = UserLanguage.InterpreterId`
 }

 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`
          SELECT DISTINCT
            ${table_name}.About, ${table_name}.AccountStatus, ${table_name}.City, ${table_name}.State, ${table_name}.Adresse, ${table_name}.ProfilePicture, 
            ${table_name}.Email, ${table_name}.FirstName, ${table_name}.GenderId, ${table_name}.Id, ${table_name}.LastName, 
            ${table_name}.LastSeen, ${table_name}.PhoneNumber, ${table_name}.Rating, ${table_name}.RatingNumber, ${table_name}.Country,
            ${table_name}.UserName, ${table_name}.Zipcode, ${table_name}.CreateAt, ${table_name}.interpreter, ${table_name}.Online, ${table_name}.MunicipalTasks, 
            ${table_name}.CategoryId, ${table_name}.DeparmentId,
            EmployeeSalery.Phonevideo, EmployeeSalery.Attendance, EmployeeSalery.KmPrice
          FROM 
            ${table_name} 
            LEFT JOIN EmployeeSalery ON ${table_name}.UserName = EmployeeSalery.UserName
            ${languageJoin}
          WHERE 
            ${subQuery} AND ${table_name}.interpreter = 1 AND ${table_name}.LockoutEnabled = 1 AND ${table_name}.InActive = 0 
           -- AND ${table_name}.Available = 1 
            ${
             languageId.length > 0
              ? 'AND UserLanguage.LanguageName = ' + languageId
              : ''
            }
      `)
  let result = []
  const rst = query.recordsets[0]
  for (let user of rst) {
   let info = user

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
  return result
 } catch (error) {
  console.log(error)
  throw new Error('connectivity error')
 }
}

async function getUsersEmails(country, languageId) {
 // Construct the sub-query for country
 let subQuery =
  country === 'Denmark'
   ? `(${table_name}.Country IS NULL OR ${table_name}.Country = @country)`
   : `${table_name}.Country = @country`

 // Initialize languageJoin and languageCondition as empty strings
 let languageJoin = ''
 let languageCondition = ''

 if (languageId) {
  languageJoin = `INNER JOIN UserLanguage ON ${table_name}.Id = UserLanguage.InterpreterId OR ${table_name}.Email = UserLanguage.InterpreterId`
  languageCondition = `AND UserLanguage.LanguageName = @languageId`
 }

 try {
  let pool = await sql.connect(config)
  let query = await pool
   .request()
   .input('country', sql.VarChar, country)
   .input('languageId', sql.VarChar, languageId).query(`
    SELECT DISTINCT ${table_name}.Email
    FROM ${table_name}
    ${languageJoin}
    WHERE ${subQuery} ${languageCondition}
  `)

  let result = query.recordset // Correct property to access recordset

  let emails = result.map((record) => record.Email)
  return emails
 } catch (error) {
  console.log('Error fetching user email list', error)
  return []
 }
}

// end of search

// fetch all interpreter
async function getInterpretersByOnlyCountry(country) {
 var subQuery =
  country === 'Denmark'
   ? `${table_name}.Country IS NULL OR ${table_name}.Country = '${country}'`
   : `${table_name}.Country = '${country}'`
 let result = []
 try {
  let pool = await sql.connect(config)
  let query = await pool.request()
   .query(`SELECT ${table_name}.About, ${table_name}.AccountStatus, ${table_name}.City, ${table_name}.State,  ${table_name}.Adresse, ${table_name}.ProfilePicture,
      ${table_name}.Email, ${table_name}.FirstName, ${table_name}.GenderId, ${table_name}.Id,  ${table_name}.LastName, 
      ${table_name}.LastSeen, ${table_name}.PhoneNumber,  ${table_name}.Rating, ${table_name}.RatingNumber, ${table_name}.Country,
      ${table_name}.UserName, ${table_name}.Zipcode, ${table_name}.CreateAt, ${table_name}.interpreter, ${table_name}.Online,  ${table_name}.MunicipalTasks, 
      ${table_name}.CategoryId, ${table_name}.DeparmentId,
      EmployeeSalery.Phonevideo,  EmployeeSalery.Attendance, EmployeeSalery.KmPrice
      FROM  ${table_name} 
      LEFT JOIN EmployeeSalery ON ${table_name}.UserName = EmployeeSalery.UserName
      WHERE ${subQuery} AND ${table_name}.interpreter = 1 AND ${table_name}.LockoutEnabled = 1 AND ${table_name}.InActive = 0 AND ${table_name}.Available = 1 `)
  //
  let msg
  //  store the resposnse of the first quary in a var
  const rst = query.recordsets[0]

  if (rst.length > 0) {
   msg = 'success'

   //  we lop through the respons to fet the user language from the langage tables
   for (let user of rst) {
    let query2 = await pool.request()
     .query(`SELECT UserLanguage.LanguageName AS value, Languages.LanguagesName AS label, PoliceApprove  FROM UserLanguage
        LEFT JOIN Languages ON UserLanguage.LanguageName = Languages.LanguagesID
        WHERE UserLanguage.InterpreterId  = '${user.Id}' OR  UserLanguage.InterpreterId  = '${user.Email}'`)

    // if a match is found for the current loop item then add it to list
    if (query2.recordset.length > 0) {
     let query3 = await pool.request()
      .query(`SELECT SkillsModel.SkillsId AS value, SkillsModel.SkillsName AS label FROM EmployeeSkills
        LEFT JOIN SkillsModel ON EmployeeSkills.SkillsId = SkillsModel.SkillsId
        WHERE EmployeeSkills.InterpreterId = '${user.Id}' OR  EmployeeSkills.InterpreterId = '${user.Email}'`)

     let query4 = await pool.request()
      .query(`SELECT UserService.ServiceId AS value, Services.ServiceName AS label FROM UserService
     LEFT JOIN Services ON UserService.ServiceId = Services.ServiceID
     WHERE UserService.InterpreterId = '${user.Id}' OR  UserService.InterpreterId = '${user.Email}' `)

     let info = user

     if (info.ProfilePicture !== null) {
      info.ProfilePicture = Buffer.from(info.ProfilePicture, 'binary').toString(
       'base64'
      )
      info.ProfilePicture = `data:image/png;base64,${info.ProfilePicture}`
     } else {
      info.ProfilePicture = 'default'
     }

     info.languages = query2.recordsets[0]
     info.skills = query3.recordsets[0]
     info.services = query4.recordsets[0]
     result.push({
      info,
     })
    }
   }
  } else msg = 'no record found'
  return {
   code: 200,
   msg,
   result,
  }
 } catch (error) {
  console.log(error)
  throw new Error('connectivity error')
 }
}

// interpteters by serviceId and location
async function getInterpretersByServiceId(serviceId, latitude, longitude) {
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`SELECT GIGs.userId, 
    (
      3959 * acos (
      cos ( radians(${latitude}) )
      * cos( radians( LC.latitude ) )
      * cos( radians( LC.longitude ) - radians(${longitude}) )
      + sin ( radians(${latitude}) )
      * sin( radians( LC.latitude ) )
    )
    ) AS distance
    FROM GIGs
    JOIN Location LC ON GIGs.userId = LC.userId
    WHERE GIGs.serviceId = ${serviceId}  AND  (
      3959 * acos (
      cos ( radians(${latitude}) )
      * cos( radians( LC.latitude ) )
      * cos( radians( LC.longitude ) - radians(${longitude}) )
      + sin ( radians(${latitude}) )
      * sin( radians( LC.latitude ) )
    )
)  < 300 
    GROUP BY GIGs.userId,  LC.latitude, LC.longitude
 `)
  var result = []
  let msg
  var records = []
  // console.log(query.recordsets[0])
  if (query.recordsets[0].length > 0) {
   // if we have more that 1 record, use the returned userIds to get user details and gig record
   records = query.recordsets[0]
   for (let record of records) {
    var info = {}
    info = await getInterpreter(record.userId)
    info = info.info
    info.distance = record.distance

    var res = await getGigsByServiceId(record.userId, serviceId)
    info.gig = res.data
    result.push({
     info,
    })
   }

   msg = 'success'
  } else msg = 'no record found'
  return {
   code: 200,
   msg,
   result,
  }
 } catch (err) {
  console.log(err)
  throw new Error('connectivity error')
 }
}

// interpreters by country
async function getInterpretersByCountry(serviceId, country) {
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`SELECT GIGs.userId
    FROM GIGs
    JOIN ${table_name} ON GIGs.userId = ${table_name}.Id
    WHERE GIGs.serviceId = ${serviceId}  AND ${table_name}.Country = '${country}'
    GROUP BY GIGs.userId,  ${table_name}.Country
 `)
  var result = []
  let msg
  var records = []
  // console.log(query.recordsets[0])
  if (query.recordsets[0].length > 0) {
   // if we have more that 1 record, use the returned userIds to get user details and gig record
   records = query.recordsets[0]
   for (let record of records) {
    var info = {}
    info = await getInterpreter(record.userId)
    info = info.info

    var res = await getGigsByServiceId(record.userId, serviceId)
    info.gig = res.data
    result.push({
     info,
    })
   }

   msg = 'success'
  } else msg = 'no record found'
  return {
   code: 200,
   msg,
   result,
  }
 } catch (err) {
  // console.log(err)
  throw new Error('connectivity error')
 }
}

// get iinterpreters by seriveId

async function getInterpreters(latitude, longitude, serviceId) {
 let result = []
 try {
  let pool = await sql.connect(config)
  let query = await pool.request()
   .query(`SELECT  ${table_name}.About, ${table_name}.AccountStatus, ${table_name}.City, ${table_name}.State,  ${table_name}.Adresse, ${table_name}.ProfilePicture,
      ${table_name}.Email, ${table_name}.FirstName, ${table_name}.GenderId, ${table_name}.Id,  ${table_name}.LastName, 
      ${table_name}.LastSeen, ${table_name}.PhoneNumber,  ${table_name}.Rating, ${table_name}.RatingNumber, ${table_name}.Country,
      ${table_name}.UserName, ${table_name}.Zipcode, ${table_name}.CreateAt, ${table_name}.interpreter, ${table_name}.Online,  ${table_name}.MunicipalTasks, ${table_name}.CategoryId,
     ${table_name}.Available, ${table_name}.DeparmentId,
      LC.latitude, LC.longitude,
      (
      3959 * acos (
      cos ( radians(${latitude}) )
      * cos( radians( LC.latitude ) )
      * cos( radians( LC.longitude ) - radians(${longitude}) )
      + sin ( radians(${latitude}) )
      * sin( radians( LC.latitude ) )
    )
    ) AS distance
      FROM  ${table_name} 
      LEFT JOIN GiGs  ON ${table_name}.Id = GiGs.userId
      JOIN Location LC ON ${table_name}.Id = LC.userId
      WHERE GiGs.serviceId = ${serviceId}
      AND ${table_name}.LockoutEnabled = 1 
      AND ${table_name}.InActive = 0 
      AND  (
      3959 * acos (
      cos ( radians(${latitude}) )
      * cos( radians( LC.latitude ) )
      * cos( radians( LC.longitude ) - radians(${longitude}) )
      + sin ( radians(${latitude}) )
      * sin( radians( LC.latitude ) )
    )
)  < 300 

      `)
  //
  let msg
  //  store the resposnse of the first quary in a var
  const rst = query.recordsets[0]

  // console.log(rst)

  if (rst.length > 0) {
   msg = 'success'

   //  we lop through the respons to fet the user language from the langage tables
   for (let user of rst) {
    let query2 = await pool.request()
     .query(`SELECT UserLanguage.LanguageName AS value, Languages.LanguagesName AS label, PoliceApprove  FROM UserLanguage
        LEFT JOIN Languages ON UserLanguage.LanguageName = Languages.LanguagesID
        WHERE UserLanguage.InterpreterId  = '${user.Id}' OR  UserLanguage.InterpreterId  = '${user.Email}'`)

    // if a match is found for the current loop item then add it to list
    if (query2.recordset.length > 0) {
     let query3 = await pool.request()
      .query(`SELECT SkillsModel.SkillsId AS value, SkillsModel.SkillsName AS label FROM EmployeeSkills
        LEFT JOIN SkillsModel ON EmployeeSkills.SkillsId = SkillsModel.SkillsId
        WHERE EmployeeSkills.InterpreterId = '${user.Id}' OR  EmployeeSkills.InterpreterId = '${user.Email}'`)

     var gigs = await getGigsByServiceId(user.Id, serviceId)

     let info = user

     if (info.ProfilePicture !== null) {
      info.ProfilePicture = Buffer.from(info.ProfilePicture, 'binary').toString(
       'base64'
      )
      info.ProfilePicture = `data:image/png;base64,${info.ProfilePicture}`
     } else {
      info.ProfilePicture = 'default'
     }

     info.languages = query2.recordsets[0]
     info.skills = query3.recordsets[0]
     info.gigs = gigs.data

     result.push({
      info,
     })
    }
   }
  } else msg = 'no record found'
  return {
   code: 200,
   msg,
   result,
  }
 } catch (error) {
  //   console.log(error)
  return {
   code: 304,
   msg: 'failed',
   error,
  }
 }
}

// update a colum
async function updatePicture(input) {
 try {
  //  the whole file is annoying
  let pool = await sql.connect(config)
  let query = await pool.request().query(`UPDATE  ${table_name}  SET 
      ${input.column} =   CONVERT(VARBINARY(MAX), '${input.value}')
      WHERE 
      Email = '${input.Email}'
      `)
  let msg
  if (query.rowsAffected[0] === 1) msg = 'success'
  else msg = 'error'
  return {
   code: 201,
   msg: msg,
  }
 } catch (err) {
  console.log(err)
  throw new Error('connectivity error')
 }
}

// async function updateData(input) {
//  try {
//   //  the whole file is annoying
//   let pool = await sql.connect(config)
//   let query = await pool.request().query(`UPDATE  ${table_name}  SET
//       ${input.column} =   '${input.value}'
//       WHERE
//       Email = '${input.Email}'
//       `)
//   let msg
//   console.log(query)
//   if (query.rowsAffected[0] === 1) msg = 'success'
//   else msg = 'error'
//   return {
//    code: 201,
//    msg: msg,
//   }
//  } catch (err) {
//   console.log(err)
//   throw new Error('connectivity error')
//  }
// }

async function updateRating(data) {
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`UPDATE  ${table_name}  SET 
      Rating =  ${data.rating},
      RatingNumber =  ${data.ratingNumber}
      WHERE 
      Id = '${data.Id}'
      `)
  let msg
  if (query.rowsAffected[0] === 1) msg = 'success'
  else msg = 'error'
  return {
   code: 201,
   msg: msg,
  }
 } catch (err) {
  console.log(err)
  throw new Error('connectivity error')
 }
}

async function updateRecord(req, res) {
 try {
  const body = req.body
  const Id = req.body.Id
  const [count, [updatedRecord]] = await AspNetUsers.update(body, {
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

async function addPricesTranslator(order) {
 //    note date created will be added if the system does not auto addd it
 try {
  let pool = await sql.connect(config)

  let query0 = await pool
   .request()
   .query(`SELECT * from  EmployeeSalery WHERE UserName = '${order.UserName}'`)
  console.log(query0)
  let msg
  if (query0.recordsets[0].length > 0) {
   msg = 'success'
  } else {
   let query = await pool.request().query(`INSERT INTO EmployeeSalery
                  (UserName, Phonevideo, Attendance, KmPrice)
                  VALUES ('${order.UserName}', ${order.Phonevideo}, ${order.Attendance}, ${order.KmPrice}) `)

   if (query.rowsAffected[0] === 1) msg = 'success'
   else msg = 'error'
  }
  return {
   code: 201,
   msg: msg,
  }
 } catch (err) {
  console.log(err)
  throw new Error('connectivity error')
 }
}

async function addPricesCustomer(order) {
 //    note date created will be added if the system does not auto addd it
 try {
  let pool = await sql.connect(config)
  let query0 = await pool
   .request()
   .query(
    `SELECT * from  CustomerPriceModel WHERE UserName = '${order.UserName}'`
   )
  let msg
  if (query0.recordsets[0].length > 0) {
   msg = 'success'
  } else {
   let query = await pool.request().query(`INSERT INTO CustomerPriceModel
                  (UserName, VideoPhoneprice, AttendancePrice, KmPrice, CompanyName)
                  VALUES ('${order.UserName}', ${order.VideoPhoneprice}, ${order.AttendancePrice},
                  ${order.KmPrice},   '${order.CompanyName}' ) `)

   if (query.rowsAffected[0] === 1) msg = 'success'
   else msg = 'error'
  }
  return {
   code: 201,
   msg: msg,
  }
 } catch (err) {
  console.log(err)
  throw new Error('connectivity error')
 }
}

async function addRole(data) {
 //    note date created will be added if the system does not auto addd it
 try {
  let pool = await sql.connect(config)
  let query0 = await pool
   .request()
   .query(`SELECT * from  AspNetUserRoles WHERE UserId = '${data.UserId}'`)
  let msg
  if (query0.recordsets[0].length > 0) {
   msg = 'role exist'
  } else {
   let query = await pool.request().query(`INSERT INTO AspNetUserRoles
                  (UserId, RoleId)
                  VALUES ('${data.UserId}','${data.RoleId}') `)
   if (query.rowsAffected[0] === 1) msg = 'success'
   else msg = 'error'
  }
  return {
   code: 201,
   msg: msg,
  }
 } catch (err) {
  console.log(err.originalError)
  throw new Error('connectivity error')
 }
}

// add a user location
async function addLocation(body) {
 //  console.log(body)
 //    note date created will be added if the system does not auto addd it
 try {
  let pool = await sql.connect(config)

  let query = await pool
   .request()
   .query(`SELECT * from  Location WHERE userId = '${body.userId}'`)

  let msg
  if (query.recordsets[0].length > 0) {
   msg = 'record updated'
   query = await pool.request().query(`UPDATE  Location  SET 
      latitude =  ${body.latitude},
      longitude =  ${body.longitude}
      WHERE 
      userId = '${body.userId}'
      `)
  } else {
   msg = 'record created'
   query = await pool.request().query(`INSERT INTO Location
                  (userId, latitude, longitude)
                  VALUES ('${body.userId}', ${body.latitude},  ${body.longitude} )`)
  }

  return {
   code: 201,
   msg: msg,
  }
 } catch (err) {
  console.log(err)
  throw new Error('connectivity error')
 }
}

// delete account
async function deleteAccount(userId) {
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`UPDATE ${table_name}
    SET LockoutEnabled = 0 WHERE
    Email = '${userId}' `)
  let msg
  if (query.rowsAffected[0] === 0) msg = 'no match found'
  else {
   msg = 'deleted'
   accountDeleteMail(userId)
  }
  return {
   code: 200,
   msg,
  }
 } catch (err) {
  console.log(err)
  throw new Error('connectivity error')
 }
}

//
async function getAuthUserRecord(userId) {
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().input('input_parameter', sql.VarChar, userId)
   .query(`SELECT Id, interpreter, Email, InActive from  ${table_name}   WHERE
           Email = @input_parameter`)
  return query.recordsets[0][0]
 } catch (error) {
  console.log(error)
  throw new Error('connectivity error')
 }
}

module.exports = {
 getUser: getUser,
 getInterpretersByOnlyCountry: getInterpretersByOnlyCountry,
 updateRecord: updateRecord,
 updateRating: updateRating,
 addPricesTranslator: addPricesTranslator,
 addPricesCustomer: addPricesCustomer,
 addRole: addRole,
 updatePicture: updatePicture,
 getDetails,
 addLocation,
 getInterpretersByServiceId,
 getInterpretersByCountry,
 deleteAccount,
 getDetailsByBookingId,
 getAuthUserRecord,

 //  clean up section

 searchTranslators,
 getUsersEmails,
}

// getUsersEmails('Nigeria', 11)
