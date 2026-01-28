var config = require('../dbconfig')
const sql = require('mssql')
const table_name = 'BookingModel'
const { BookingModel } = require('../models')

const availability = require('./availability')
const mailOperation = require('./mail')
const moment = require('moment')

// SELECT TOP 1 * FROM Table ORDER BY ID DESC

// fetch single request
async function getBookings(column, userId, email) {
 try {
  let pool = await sql.connect(config)
  let query = await pool.request()
   .query(`SELECT ${table_name}.BookingID, ${table_name}.OrdreNumber, ${table_name}.CreateDate, ${table_name}.CreateBy, ${table_name}.BellStatus,
  ${table_name}.DateTimeStart, ${table_name}.DateTimeEnd, ${table_name}.TaskTypeId, ${table_name}.ToLanguageID,
  ${table_name}.FromLanguageID, ${table_name}.InterpreterID, ${table_name}.CompanyName, ${table_name}.DepartmentID,
  ${table_name}.CitizenName, ${table_name}.CitizonPhone, ${table_name}.Remark, ${table_name}.VideoApi, ${table_name}.RekvirantID,
  ${table_name}.InterpreterSalary, ${table_name}.PricesCustomer, ${table_name}.kmTilTask, ${table_name}.Address,  ${table_name}.OtherAdress,
  ${table_name}.Duration,  ${table_name}.Tfare,  ${table_name}.TfareCustomer, ${table_name}.StatusNameId AS StatusName,  
  ${table_name}.RateStatus, ${table_name}.BookingForSelf, ${table_name}.InterpreterSalaryPending, ${table_name}.RequirePolice, 
  ${table_name}.CreateByApp, ${table_name}.IsBookingCompleted,${table_name}.Attachment,${table_name}.ServiceId,
  ${table_name}.GenderID, ${table_name}.MessageToCitizen, ${table_name}.RemarkAdmin, ${table_name}.RemarkBell,
  Languages.LanguagesName AS ToLanguageName,
  BTE.ChangeInterpreter, BTE.CustomerApprove, BTE.BookingtimeEndID, BTE.Endtime AS NewEndTime,
  DEPT.Adresse AS DeptAdresse, DEPT.City AS DeptCity,  DEPT.Zipcode AS DeptZipcode, DEPT.DepartmentName
FROM ${table_name} 
LEFT JOIN Languages ON ${table_name}.ToLanguageID = Languages.LanguagesID
LEFT JOIN (
  SELECT BookingID, MAX(BookingtimeEndID) AS LatestBookingtimeEndID
  FROM bookingtimeEnd
  GROUP BY BookingID
) AS LatestBookingtimeEnd ON ${table_name}.BookingID = LatestBookingtimeEnd.BookingID
LEFT JOIN bookingtimeEnd AS BTE ON LatestBookingtimeEnd.BookingID = BTE.BookingID AND LatestBookingtimeEnd.LatestBookingtimeEndID = BTE.BookingtimeEndID
LEFT JOIN Deparments DEPT ON ${table_name}.DepartmentID = DEPT.DepartmentID
WHERE ${table_name}.${column} IN ('${userId}', '${email}')
  OR RekvirantID = '${email}'
ORDER BY DateTimeStart ASC
`)

  return query.recordsets[0]
 } catch (error) {
  throw new Error('connectivity error')
 }
}

async function getBooking(BookingID) {
 try {
  let pool = await sql.connect(config)
  let query = await pool.request()
   .query(`SELECT TOP (1) ${table_name}.BookingID, ${table_name}.OrdreNumber, ${table_name}.CreateDate, ${table_name}.CreateBy, ${table_name}.BellStatus,
      ${table_name}.DateTimeStart, ${table_name}.DateTimeEnd, ${table_name}.TaskTypeId, ${table_name}.ToLanguageID,
      ${table_name}.FromLanguageID, ${table_name}.InterpreterID, ${table_name}.CompanyName, ${table_name}.DepartmentID,
      ${table_name}.CitizenName, ${table_name}.CitizonPhone, ${table_name}.Remark, ${table_name}.VideoApi, ${table_name}.RekvirantID,
      ${table_name}.InterpreterSalary, ${table_name}.PricesCustomer, ${table_name}.kmTilTask, ${table_name}.Address,  ${table_name}.OtherAdress,
      ${table_name}.Duration,  ${table_name}.Tfare,  ${table_name}.TfareCustomer, ${table_name}.StatusNameId AS StatusName,  
      ${table_name}.RateStatus, ${table_name}.BookingForSelf, ${table_name}.InterpreterSalaryPending, ${table_name}.RequirePolice, 
      ${table_name}.CreateByApp, ${table_name}.IsBookingCompleted,${table_name}.Attachment,${table_name}.ServiceId,
      ${table_name}.OfferStage, ${table_name}.MessageToCitizen,
      Languages.LanguagesName AS ToLanguageName,
      BTE.ChangeInterpreter, BTE.CustomerApprove, BTE.BookingtimeEndID, BTE.Endtime AS NewEndTime,
      DEPT.Adresse AS DeptAdresse, DEPT.City AS DeptCity,  DEPT.Zipcode AS DeptZipcode
 
      from ${table_name} 
      LEFT JOIN Languages ON ${table_name}.ToLanguageID = Languages.LanguagesID
      LEFT JOIN bookingtimeEnd BTE ON ${table_name}.BookingID = BTE.BookingID
      LEFT JOIN Deparments DEPT ON ${table_name}.DepartmentID = DEPT.DepartmentID
      WHERE ${table_name}.BookingID = ${BookingID} `)

  return query.recordsets[0][0]
 } catch (error) {
  console.log(error)
  throw new Error('connectivity error')
 }
}

// get a specific booking

// update status
async function updateStatus(status, BookingID) {
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`UPDATE  ${table_name}  SET 
      StatusNameId =  ${status} 
      WHERE 
      BookingID = ${BookingID}
      `)
  let msg
  if (query.rowsAffected[0] === 1) msg = 'success'
  else msg = 'error'
  return msg
 } catch (error) {
  throw new Error('connectivity error')
 }
}

// update booking interpreter id to anonymous after rejection
async function changeInterPreterToAnonymous(body) {
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`UPDATE  ${table_name}  SET 
      InterpreterID =  '${body.InterpreterID}'
      WHERE 
      BookingID = ${body.BookingID}
      `)
  let msg
  if (query.rowsAffected[0] === 1) msg = 'success'
  else msg = 'error'
  return msg
 } catch (error) {
  console.log(error)
  throw new Error('connectivity error')
 }
}

//  update bell status
// update status
async function updateBookingColumn(column, value, BookingID) {
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`UPDATE  ${table_name}  SET 
      ${column} =  ${value} 
      WHERE 
      BookingID = ${BookingID}
      `)
  let msg
  if (query.rowsAffected[0] === 1) msg = 'success'
  else msg = 'error'
  return msg
 } catch (error) {
  throw new Error('connectivity error')
 }
}

async function setRated(BookingID) {
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`UPDATE  ${table_name}  SET 
      RateStatus =  1
      WHERE 
      BookingID = ${BookingID}
      `)
  let msg
  if (query.rowsAffected[0] === 1) msg = 'success'
  else msg = 'error'
  return msg
 } catch (err) {
  console.log(err)
  throw new Error('connectivity error')
 }
}

// add record for register
async function addBooking(order) {
 //    note date created will be added if the system does not auto addd it
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`INSERT INTO ${table_name}
                  (OrdreNumber,  CreateBy, DateTimeStart, DateTimeEnd, TaskTypeId, FromLanguageID, ToLanguageID,
                    InterpreterID, CitizenName, BellStatus, MessageToCitizenPhone, CitizonPhone, Address, OtherAdress, Duration, InterpreterSalary, PricesCustomer, Tfare, 
                    TfareCustomer, Remark,  StatusNameId, InterPay, RateStatus, VideoApi, KmTilTask, CreateByApp, RekvirantID,CompanyName, BookingForSelf, RequirePolice, SelectedUniq,  IsBookingCompleted, Attachment, 
                    ServiceId, OfferStage, MessageToCitizen, DepartmentID, RowVersion, RemarkBell, RemarkAdmin, GenderID)
                  VALUES ('${order.OrderNumber}', '${order.CreateBy}',  CAST(N'${order.DateTimeStart}' AS DateTime2),  CAST(N'${order.DateTimeEnd}' AS DateTime2),
                  '${order.TaskTypeId}', 75, ${order.ToLanguageID},  '${order.InterpreterID}',  '${order.CitizenName}',
                  0, 0, '${order.CitizenNumber}',  '${order.Address}', '${order.Address}',  '${order.Duration}',  ${order.Fee},  ${order.FeeCustomer},  ${order.Tfare},
                  ${order.TfareCustomer},   '${order.Remark}', 1, 0, 0, '${order.OnlineMeeting}','${order.KmTilTask}', 1, '${order.RekvirantID}', '${order.CompanyName}', ${order.BookingForSelf}, ${order.RequirePolice}, 1,
                  ${order.IsBookingCompleted}, '${order.Attachment}', ${order.serviceId},  '${order.OfferStage}', '${order.MessageToCitizen}',  ${order.DepartmentID}, 0, '${order.RemarkBell}', '${order.RemarkAdmin}', ${order.GenderID})`)

  let msg
  let data = null
  if (query.rowsAffected[0] === 1) {
   msg = 'success'
   query = await pool.request().query(`SELECT TOP (1) BookingID
            FROM BookingModel
            WHERE CreateBy = '${order.CreateBy}'      
            ORDER BY BookingID DESC`)
   data = query.recordsets[0][0]
   //  send mail
   //  order.bookingId = data[0].BookingID
   //  mailOperation.bookingConfirmation(order)
  } else msg = 'error'
  return data
 } catch (error) {
  console.log(error)
  throw new Error('connectivity error')
 }
}

// rejection history
async function checkRejection(bookingId) {
 //    note date created will be added if the system does not auto addd it
 try {
  let pool = await sql.connect(config)
  let query = await pool
   .request()
   .query(
    ` SELECT * FROM RejectedInterpreterModel WHERE BookingID = ${bookingId}`
   )
  let msg
  let data = null
  if (query.recordsets[0].length > 0) {
   msg = true
   data = query.recordsets[0]
  } else msg = false
  return {
   code: 200,
   msg: msg,
   data,
  }
 } catch (error) {
  return {
   code: 404,
   msg: false,
   error,
  }
 }
}
async function editBooking(order) {
 //    note date created will be added if the system does not auto addd it
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`UPDATE ${table_name}
                    SET
                    DateTimeStart =  CAST(N'${order.DateTimeStart}' AS DateTime),
                    DateTimeEnd =  CAST(N'${order.DateTimeEnd}' AS DateTime), 
                    TaskTypeId =   '${order.TaskTypeId}',  
                    ToLanguageID =  ${order.ToLanguageID},   
                    CitizenName = '${order.CitizenName}', 
                    OrdreNumber = '${order.OrderNumber}', 
                    Address =  '${order.Address}' , 
                    Duration =  '${order.Duration}', 
                    Remark = '${order.Remark}',  
                    StatusNameId = 1,
                    InterpreterSalary = ${order.Fee}, 
                    PricesCustomer = ${order.FeeCustomer}, 
                    Tfare = ${order.Tfare}, 
                   
                    TfareCustomer = ${order.TfareCustomer}, 
                    InterpreterID = '${order.InterpreterID}', 
                    VideoApi = '${order.OnlineMeeting}', 
                    KmTilTask = '${order.KmTilTask}',
                    RequirePolice = ${order.RequirePolice}
                    WHERE 
                    BookingID = ${order.BookingID}
                   `)

  let msg
  if (query.rowsAffected[0] === 1) msg = 'success'
  else msg = 'error'
  return msg
 } catch (error) {
  throw new Error('connectivity error')
 }
}

// this sis used for offer manipulation
async function editBookingApplied(order) {
 //    note date created will be added if the system does not auto addd it

 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`UPDATE ${table_name}
                    SET            
                    BellStatus = 1, 
                    OfferStage = '${order.OfferStage}',
                    InterpreterSalary = ${order.Fee}, 
                    PricesCustomer = ${order.FeeCustomer}, 
                    Tfare = ${order.Tfare}, 
                    TfareCustomer = ${order.TfareCustomer},  
                    KmTilTask = '${order.KmTilTask}',
                    IsBookingCompleted=${order.IsBookingCompleted}
                    WHERE 
                    BookingID = ${order.BookingID}
                   `)

  let msg
  if (query.rowsAffected[0] === 1) msg = 'success'
  else msg = 'error'
  return msg
 } catch (error) {
  console.log(error)
  throw new Error('connectivity error')
 }
}

// this is used to accepted posted request

async function acceptRequest(order) {
 //    note date created will be added if the system does not auto addd it

 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`UPDATE ${table_name}
                    SET            
                    BellStatus = 1, 
                    InterpreterID='${order.InterpreterID}',
                    InterpreterSalary = ${order.Fee}, 
                    PricesCustomer = ${order.FeeCustomer}, 
                    Tfare = ${order.Tfare}, 
                    TfareCustomer = ${order.TfareCustomer},  
                    KmTilTask = '${order.KmTilTask}',
                    StatusNameId =2

                    WHERE 
                    BookingID = ${order.BookingID}
                   `)

  let msg
  if (query.rowsAffected[0] === 1) msg = 'success'
  else msg = 'error'
  return msg
 } catch (error) {
  console.log(error)
  throw new Error('connectivity error')
 }
}

async function extension(order) {
 //    note date created will be added if the system does not auto addd it
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`UPDATE ${table_name}
                    SET           
                    StatusNameId = ${order.StatusNameId}
                    WHERE 
                    BookingID = '${order.BookingID}'
                   `)

  //
  updateTimeEndTable(order)
  //
  let msg
  if (query.rowsAffected[0] === 1) msg = 'success'
  else msg = 'error'
  return msg
 } catch (error) {
  throw new Error('connectivity error')
 }
}

// add extension to booking table

async function updateTimeEndTable(order) {
 //    note date created will be added if the system does not auto addd it

 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`INSERT INTO bookingtimeEnd
                  (BookingID, Endtime, CreateBy, ChangeInterpreter, CustomerApprove)
                  VALUES (${order.recordId},  CAST(N'${order.NewDateTimeEnd}' AS DateTime), '${order.InterpreterID}',  1, 0)`)

  let msg
  if (query.rowsAffected[0] === 1) msg = 'success'
  else msg = 'error'

  return msg
 } catch (err) {
  console.log(err)
  throw new Error('connectivity error')
 }
}

// change the status of extended time booking

async function changeNewTimeStatus(order) {
 const { status, recordId } = order
 try {
  let pool = await sql.connect(config)
  if (status === 1) {
   await pool.request().query(`UPDATE  bookingtimeEnd  SET 
      CustomerApprove = 1 
      WHERE 
      BookingtimeEndID = ${recordId}
      `)

   await pool.request().query(`UPDATE ${table_name}
                    SET           
                    StatusNameId = 2,
                    DateTimeEnd  =   CAST(N'${order.NewEndTime}' AS DateTime2),
                    InterpreterSalary = ${order.NewFeeTranlator}, 
                    PricesCustomer = ${order.NewFeeCustomer}, 
                    Duration =  '${order.duration}'
                    WHERE 
                    BookingID = '${order.recordId}'
                   `)
  } else {
   await pool.request().query(`UPDATE ${table_name}
                    SET           
                    StatusNameId = 2
                    WHERE 
                    BookingID = '${order.recordId}'
                   `)
  }

  return 'success'
 } catch (err) {
  console.log(err)
  throw new Error('connectivity error')
 }
}

// delete bookings
async function deleteBooking(bookindID) {
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`DELETE FROM  ${table_name}
    WHERE BookingID = ${bookindID} `)
  let msg
  if (query.rowsAffected[0] === 0) msg = 'no match found'
  else msg = 'Deleted'
  return msg
 } catch (err) {
  return {
   code: 300,
   msg: 'Unable to delete',
  }
 }
}

async function updateRejected(data) {
 try {
  console.log(data, 'From rejected')
  let pool = await sql.connect(config)
  // Get user data

  let query2 = await pool.request().query(`INSERT INTO RejectedInterpreterModel 
       (InterpreterID, BookingID, StatusName)
       VALUES  ( '${data.InterpreterID}',  ${data.BookingID}, ${data.StatusName} ) `)

  // console.log("qury", query2);
  if (query2.rowsAffected[0] === 1) msg = 'success'
  else msg = 'error'

  return msg
 } catch (error) {
  console.log(error)
  throw new Error('connectivity error')
 }
}

async function bookingNotification() {
 try {
  // construct date
  var theDate = new Date(new Date().getTime() + 86400000)

  theDate = new Date(theDate).toISOString().split('T')
  theDate = theDate[0]

  let pool = await sql.connect(config)
  let query = await pool.request()
   .query(`SELECT  ${table_name}.BookingID,   ${table_name}.CreateBy,
          ${table_name}.DateTimeStart, ${table_name}.DateTimeEnd,  ${table_name}.InterpreterID,
          ${table_name}.TaskTypeId, ${table_name}.VideoApi, ${table_name}.OtherAdress, ${table_name}.Address,
          Languages.LanguagesName AS ToLanguageName
          from ${table_name}
          LEFT JOIN Languages ON ${table_name}.ToLanguageID = Languages.LanguagesID
          WHERE 
          DateTimeStart  LIKE '%${theDate}%' AND StatusNameId = 2
          `)

  var bookings = query.recordsets[0]

  if (bookings.length > 0) {
   for (const booking of bookings) {
    //get email to send mail
    query = await pool.request().query(`SELECT Email, FirstName FROM AspNetUsers
               WHERE Id = '${booking.InterpreterID}' OR Email = '${booking.InterpreterID}'
               `)
    const record = query.recordsets[0][0]
    // console.lo
    if (record.Email) {
     const body = {
      bookingId: booking.BookingID,
      recipient: [record.Email],
      userName: record.FirstName,
      startDate: moment.utc(booking.DateTimeStart).format('DD-MM-YYYY'),
      startTime: moment.utc(booking.DateTimeStart).format('HH:mm'),
      endTime: moment.utc(booking.DateTimeEnd).format('HH:mm'),
      toLanguage: booking.ToLanguageName,
      taskType:
       booking.TaskTypeId === 1
        ? 'Fremmøde'
        : booking.TaskTypeId === 2
        ? 'Video'
        : 'Telefon',
      meetingPoint: booking.Address || booking.OtherAdress,
      link: booking.VideoApi,
     }

     mailOperation.bookingReminderMail(body)
    }
    // send notification
    const body = {
     userId: booking.InterpreterID,
     title: 'Booking Notification',
     text: `Greetings ${record.FirstName}! This is to remind you that you have a an appointment with booking ID ${booking.BookingID}
     coming up tomorrow.`,
     bookingId: booking.BookingID,
    }
    mailOperation.notification(body)
   }
  }
 } catch (error) {
  console.log('Problem with sending remider notification')
 }
}

// check avaailability

async function checkAvailability(newSt, newET, intepreterId) {
 try {
  // construct date
  var theDate = new Date(newSt)
  theDate = new Date(theDate).toISOString().split('T')
  theDate = theDate[0]
  console.log(newSt)

  let pool = await sql.connect(config)
  let query = await pool.request()
   .query(`SELECT  ${table_name}.BookingID,   ${table_name}.CreateBy,
             ${table_name}.DateTimeStart, ${table_name}.DateTimeEnd ,  ${table_name}.InterpreterID
             from ${table_name}
             WHERE InterpreterID = '${intepreterId}' AND
             DateTimeStart   LIKE '%${theDate}%' AND StatusNameId = 2
             `)

  var bookings = query.recordsets[0]

  if (bookings.length > 0) {
   for (const booking of bookings) {
    if (
     (new Date(newSt).getTime() >= new Date(booking.DateTimeStart).getTime() &&
      new Date(newSt).getTime() < new Date(booking.DateTimeEnd).getTime()) ||
     (new Date(newET).getTime() > new Date(booking.DateTimeStart).getTime() &&
      new Date(newET).getTime() <= new Date(booking.DateTimeEnd).getTime())
    ) {
     return {
      code: 201,
      isFree: false,
     }
    }
   }

   return {
    code: 201,
    isFree: true,
   }
  } else {
   return {
    code: 201,
    isFree: true,
   }
  }
 } catch (error) {
  return {
   code: 300,
   msg: 'failed',
   error,
   isFree: false,
  }
 }
}

// get anonymous bookings

async function getOpenBookings(req, res) {
 let { userLanguagesToTuple, genderId } = req.params

 const { Id } = res?.locals

 if (userLanguagesToTuple === 'non') return res.status(200).json([])

 try {
  let pool = await sql.connect(config)

  let query = await pool.request().query(`SELECT BookingID
   FROM RejectedInterpreterModel WHERE InterpreterID  = '${Id}'
  `)

  let record = query.recordsets[0]

  const rejectedRecords = `(${record.map((item) => item.BookingID).join(', ')})`

  query = await pool.request()
   .query(`SELECT ${table_name}.BookingID, ${table_name}.OrdreNumber, ${table_name}.CreateDate, ${table_name}.CreateBy, ${table_name}.BellStatus,
   ${table_name}.DateTimeStart, ${table_name}.DateTimeEnd, ${table_name}.TaskTypeId, ${table_name}.ToLanguageID,
   ${table_name}.FromLanguageID, ${table_name}.InterpreterID, ${table_name}.CompanyName, ${table_name}.DepartmentID,
   ${table_name}.CitizenName, ${table_name}.CitizonPhone, ${table_name}.Remark, ${table_name}.VideoApi, ${table_name}.RekvirantID,
   ${table_name}.InterpreterSalary, ${table_name}.PricesCustomer, ${table_name}.kmTilTask, ${table_name}.Address,  ${table_name}.OtherAdress,
   ${table_name}.Duration,  ${table_name}.Tfare,  ${table_name}.TfareCustomer, ${table_name}.StatusNameId AS StatusName,  
   ${table_name}.RateStatus, ${table_name}.BookingForSelf, ${table_name}.InterpreterSalaryPending, ${table_name}.RequirePolice, 
   ${table_name}.CreateByApp, ${table_name}.IsBookingCompleted,${table_name}.Attachment,${table_name}.ServiceId,
   ${table_name}.OfferStage, ${table_name}.MessageToCitizen, ${table_name}.GenderID,
   Languages.LanguagesName AS ToLanguageName
  FROM ${table_name}  
  LEFT JOIN Languages ON ${table_name}.ToLanguageID = Languages.LanguagesID
  WHERE ${table_name}.InterpreterID = 'Anonym'  
  AND   ${table_name}.DateTimeEnd > CURRENT_TIMESTAMP
  AND ${table_name}.ToLanguageID IN ${userLanguagesToTuple}
  AND ${table_name}.BookingID NOT IN ${rejectedRecords}
  AND ${table_name}.StatusNameId = 1
  --temporary disabled gender id
  AND (${table_name}.GenderID IS NULL OR ${table_name}.GenderID = 0 OR ${table_name}.GenderID = ${genderId})
  ORDER BY DateTimeStart ASC
 `)

  res.status(200).json(query.recordsets[0])
 } catch (error) {
  console.log(error)
  res.status(500).json({
   message: error,
  })
 }
}

async function updateBooking(req, res) {
 try {
  const body = req.body
  const BookingID = body.recordId

  // Check if the StatusNameId in the payload is 2
  if (body.StatusNameId === 2) {
   // Fetch the current booking from the database
   const currentBooking = await BookingModel.findOne({
    where: {
     BookingID: BookingID,
    },
   })

   if (!currentBooking) {
    return res.status(404).json({
     message: 'Booking not found',
     error: true,
    })
   }

   // Check if the current booking's StatusNameId is also 2
   if (currentBooking.StatusNameId === 2) {
    return res.status(400).json({
     message: 'Unfortunately, this booking has been approved',
     error: true,
    })
   }
  }

  // Proceed with the update
  const [count, [updatedRecord]] = await BookingModel.update(body, {
   where: {
    BookingID: BookingID,
   },
   returning: true, // This option returns the updated record
  })

  if (count > 0 && updatedRecord) {
   // Run this if it's an extensions update
   if (body.updateTimeEndTable) {
    updateTimeEndTable(body)
   }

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
   message: error.message || 'An unexpected error occurred',
   error: true,
  })
 }
}

module.exports = {
 addBooking,
 getBookings: getBookings,
 getBooking: getBooking,
 updateStatus: updateStatus,
 editBooking: editBooking,
 setRated: setRated,
 extension: extension,
 deleteBooking,
 updateBookingColumn: updateBookingColumn,
 editBookingApplied,
 updateRejected: updateRejected,
 changeInterPreterToAnonymous: changeInterPreterToAnonymous,
 checkRejection: checkRejection,
 changeNewTimeStatus,
 bookingNotification,
 checkAvailability,
 acceptRequest,
 getOpenBookings,
 updateBooking,
}

// mailOperation.bookingTimeExrension(body)
// bookingNotification()
