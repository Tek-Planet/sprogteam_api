const nodemailer = require('nodemailer')
const dotenv = require('dotenv')

var admin = require('firebase-admin')

var serviceAccount = require('../sprogteam-267cd-firebase-adminsdk-wurf6-da3be9ce63.json')
const ejs = require('ejs')

const tokensOperation = require('./token')
const moment = require('moment')

// Check if Firebase app is already initialized
if (!admin.apps.length) {
 admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: 'https://sprogteam-267cd-default-rtdb.firebaseio.com',
 })
}

dotenv.config()

// const { EMAILUSER, PASS, NOREPLY } = process.env

let transporter = nodemailer.createTransport({
 service: 'Outlook365',
 host: 'smtp.office365.com',
 port: '587',
 tls: {
  ciphers: 'SSLv3',
  rejectUnauthorized: false,
 },
 auth: {
  user: EMAILUSER, // generated ethereal user
  pass: PASS, // generated ethereal password
 },
})

// temp gmail

// const EMAILUSER = 'techplanet49@gmail.com',
//  PASS = 'xqfkyznkgvyqexoy'

// let transporter = nodemailer.createTransport({
//  // pool: true,
//  service: 'gmail',
//  host: 'smtp.gmail.com',
//  port: 587,
//  secure: false,
//  //  host: 'smtp.gmail.com',
//  // secure: true, // true for 465, false for other ports
//  auth: {
//   user: EMAILUSER, // generated ethereal user
//   pass: PASS, // generated ethereal password
//  },
// })

// account creation
async function createAccount(req, res) {
 const body = req.body
 // Generate test SMTP service account from ethereal.email
 // Only needed if you don't have a real mail account for testing

 // send mail with defined transport object
 try {
  let info = await transporter.sendMail({
   from: EMAILUSER, // sender address
   to: body.recipient, // list of receivers
   subject: 'Account Creation', // Subject line
   html: `<p>Hi,</p>
     <p>Use the code below to verify your email on SprogTeam.<p/>
 
    <p  style="color:blue;"><b>Reset code :  ${body.code}. </b> </p>
 
     The code will expire in 10 minutes,
     copy, and code paste in your app.
     <br><br>

 
    <p>http://www.sprogteam.dk/ Med venlig hilsen Sprogteam,
    <br>info@sprogteam.dk
    <br>tlf: 29 82 54 21
    <br>En del af Aats
    <br>Denne email kan ikke besvares</p>`, // plain text body
   // html: "<b>Hello world?</b>", // html body

   // text:'more info at our website'
  })

  res.status(201).json({ message: 'success', code: body.code })
  // Message sent: <b658f8ca-6296-ccf4-8306-87d57a0b4321@example.com>
 } catch (error) {
  console.log('Message sent: %s', error)
  res.status(500).json({
   message: error,
   error: true,
  })
 }
}

// new email template
const bookingConfirmation = async (body) => {
 const bookingOperation = require('./booking')

 var rejection = await bookingOperation.checkRejection(body.bookingId)

 const isCustomer = body?.isCustomer
 const approved = body?.isApproved
 //  this will be use to add translator email
 const addTranslatorEmail = body?.isUser ? false : true

 console.log(addTranslatorEmail, body.isUser, 'TELL IF THIS WILL INCLUDE EMAIL')

 const currentDate = body?.currentDate
  ? body?.currentDate
  : new Date().toISOString()
 const subject = rejection.msg
  ? `Ændring på  ${body.taskType} booking fra Sprogteam`
  : `Bestilling på  ${body.taskType} booking fra Sprogteam`

 //  approved
 //   ? rejection.msg
 //     ? 'Ændring på Fremmøde booking fra Sprogteam'
 //     : `Tak for din bexkræftelse på ${body.taskType} i Sprogteam`
 //   : 'Bestilling på Telefon booking fra Sprogteam'
 //  console.log(body?.isApproved, 'vs', approved, 'vs', subject)
 try {
  // send mail to customer
  ejs.renderFile(
   __dirname + '/templates/email.html',
   { body, subject, isCustomer, approved, currentDate, addTranslatorEmail },
   (err, data) => {
    if (err) {
     console.log(err)
    } else {
     var mailOptions = {
      from: EMAILUSER,
      to: body.recipient,
      // bcc: [body.bcc],
      subject: 'VS: ' + subject,
      html: data,
     }

     transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
       return console.log('unable to send mail', error)
      }
      console.log('Message sent: %s', info.messageId)
     })
    }
   }
  )

  // send mail to translator
 } catch (error) {
  console.log('mail error ', error)
 }
}

const bookingConfirmationTranslator = async (body) => {
 const isCustomer = body?.isCustomer
 const approved = body?.isApproved
 const addTranslatorEmail = false
 const currentDate = body?.currentDate
  ? body?.currentDate
  : new Date().toISOString()

 const subject = `Tak for din bekræftelse på ${body.taskType} i Sprogteam`

 try {
  // send mail to customer
  ejs.renderFile(
   __dirname + '/templates/email.html',
   { body, subject, isCustomer, approved, currentDate, addTranslatorEmail },
   (err, data) => {
    if (err) {
     console.log(err)
    } else {
     var mailOptions = {
      from: EMAILUSER,
      to: body.recipient,
      bcc: [body.bcc],
      subject: 'VS: ' + subject,
      html: data,
     }

     transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
       return console.log('unable to send mail', error)
      }
      console.log('Message sent: %s', info.messageId)
     })
    }
   }
  )

  // send mail to translator
 } catch (error) {
  console.log('mail error ', error)
 }
}

// booking cancelation mail
async function bookingCancelation(body) {
 // Generate test SMTP service account from ethereal.email
 // Only needed if you don't have a real mail account for testing
 // send mail with defined transport object

 const subject = body.title
 const isCustomer = true
 const approved = false
 const addTranslatorEmail = false
 const currentDate = moment().format('MMMM Do YYYY, h:mm a')
 try {
  // send mail to customer
  ejs.renderFile(
   __dirname + '/templates/email.html',
   { body, subject, isCustomer, approved, currentDate, addTranslatorEmail },
   (err, data) => {
    if (err) {
     console.log(err)
    } else {
     var mailOptions = {
      from: EMAILUSER,
      to: body.recipient,
      // bcc: [],
      subject: 'VS ' + subject,
      html: data,
     }

     transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
       return console.log('unable to send mail', error)
      }
      console.log('Message sent: %s', info.messageId)
     })
    }
   }
  )

  // send mail to translator
 } catch (error) {
  console.log('mail error ', error)
 }
}

// booking time extension mail
async function bookingTimeExrension(body) {
 // Generate test SMTP service account from ethereal.email
 // Only needed if you don't have a real mail account for testing

 // create reusable transporter object using the default SMTP transport

 const subject = 'Booking Time Extension'
 const isCustomer = true
 const approved = false
 const currentDate = moment().format('MMMM Do YYYY, h:mm a')
 const addTranslatorEmail = false
 try {
  // send mail to customer
  ejs.renderFile(
   __dirname + '/templates/email.html',
   { body, subject, isCustomer, approved, currentDate, addTranslatorEmail },
   (err, data) => {
    if (err) {
     console.log(err)
    } else {
     var mailOptions = {
      from: EMAILUSER,
      to: body.recipient,
      // bcc: [],
      subject: 'VS ' + subject,
      html: data,
     }

     transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
       return console.log('unable to send mail', error)
      }
      console.log('Message sent: %s', info.messageId)
     })
    }
   }
  )

  // send mail to translator
 } catch (error) {
  console.log('mail error ', error)
 }
}

// password reset maill
async function passwordReset(req, res) {
 const body = req.body
 // Generate test SMTP service account from ethereal.email
 // Only needed if you don't have a real mail account for testing

 // send mail with defined transport object
 try {
  let info = await transporter.sendMail({
   from: EMAILUSER, // sender address
   to: body.recipient, // list of receivers
   subject: 'Password Reset Confirmation Code', // Subject line
   html: `<p>Hi ${body.userName},</p>
    <p>Use the code below to reset your SprogTeam account.<p/>

   <p  style="color:blue;"><b>Reset code :  ${body.code}. </b> </p>

    The code will expire in 10 minutes,
    copy, and code paste in your app.
    <br><br>



   <p>http://www.sprogteam.dk/ Med venlig hilsen Sprogteam,
   <br>info@sprogteam.dk
   <br>tlf: 29 82 54 21
   <br>En del af Aats
   <br>Denne email kan ikke besvares</p>`, // plain text body
   // html: "<b>Hello world?</b>", // html body

   // text:'more info at our website'
  })

  res.status(201).json({ message: 'success', code: body.code })
  // Message sent: <b658f8ca-6296-ccf4-8306-87d57a0b4321@example.com>
 } catch (error) {
  console.log('Message sent: %s', error)
  res.status(500).json({
   message: error,
   error: true,
  })
 }
}

// notification
async function notification(body) {
 try {
  if (
   body.userId === null ||
   body.userId === undefined ||
   body.userId === 'undefined'
  ) {
   return 'Invalid user Id provided'
  }

  var tokens = await tokensOperation.getTokens(body.userId)

  if (tokens.length === 0) {
   return 'empty token body'
  }

  var extraData = body.info
   ? body.info
   : { bookingId: body.bookingId ? body.bookingId.toString() : '0000' }

  const res = await admin.messaging().sendEachForMulticast({
   tokens: tokens,
   notification: {
    title: body.title,
    body: body.text,
   },
   icon: 'myicon',
   data: extraData,
  })
  console.log('notificatio sent', res, res?.responses[0].error)
  return { msg: 'success' }
 } catch (error) {
  console.log('bug', error)
  return { msg: 'failed', error }
 }
}

// send reminder mail
// mail reminder
async function bookingReminderMail(body) {
 const subject = 'Booking Reminder'
 const isCustomer = false
 const approved = true
 const currentDate = moment().format('MMMM Do YYYY, h:mm a')
 try {
  // send mail to customer
  ejs.renderFile(
   __dirname + '/templates/reminder.html',
   { body, subject, isCustomer, approved, currentDate },
   (err, data) => {
    if (err) {
     console.log(err)
    } else {
     var mailOptions = {
      from: EMAILUSER,
      to: body.recipient,
      // bcc: [],
      subject: 'VS ' + subject,
      html: data,
     }

     transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
       return console.log('unable to send mail', error)
      }
      console.log('Message sent: %s', info.messageId)
     })
    }
   }
  )

  // send mail to translator
 } catch (error) {
  console.log('mail error ', error)
 }
}

async function accountDeleteMail(email) {
 try {
  transporter.sendMail({
   from: EMAILUSER, // sender address
   to: EMAILUSER, // list of receivers,
   subject: 'Account Deleting', // Subject line
   html: `<p>
   Hi admin, a user with email address ${email} 
   has requested to have their account deleted.</p>
    `, // plain text body
  })
 } catch (error) {
  console.log('Message sent: %s', error)

  // Message sent: <b658f8ca-6296-ccf4-8306-87d57a0b4321@example.com>
 }
}

// translator feedback mail

async function feedbackMail(body) {
 try {
  transporter.sendMail({
   from: EMAILUSER, // sender address
   to: EMAILUSER, // list of receivers
   subject: body.title, // Subject line
   // bcc: [EMAILUSER],
   html: `
      <p>This mail is to provide feedback on booking  ${body.bookindID}<p/>
      <p> ${body.title}</p>
      <p> ${body.details}</p>
      <p> ${body.OrdreNumber !== null ? body.OrdreNumber : ''}</p>


      <br><br>
  
     <p>http://www.sprogteam.dk/ Med venlig hilsen Sprogteam,
     <br>info@sprogteam.dk
     <br>tlf: 29 82 54 21
     <br>En del af Aats
     <br>Denne email kan ikke besvares</p>`,
  })
 } catch (error) {
  console.log('Message sent: %s', error)
 }
}

// general mail send message
async function sendEmail(path, body, subject) {
 try {
  // send mail to customer
  ejs.renderFile(path, { body, subject }, (err, data) => {
   if (err) {
    console.log(err)
   } else {
    var mailOptions = {
     from: EMAILUSER,
     to: body.recipient,
     // bcc: [],
     subject: subject,
     html: data,
    }

    transporter.sendMail(mailOptions, (error, info) => {
     if (error) {
      return console.log('unable to send mail', error)
     }
     console.log('Message sent: %s', info.messageId)
    })
   }
  })

  // send mail to translator
 } catch (error) {
  console.log('mail error ', error)
 }
}

// send email notification to translators when a new anonymous booking is created
//
const newAnonymousBookingEmail = async (req, res) => {
 const body = req.body

 const userOperation = require('./user')

 let emails = []

 emails = await userOperation.getUsersEmails(body.country, body.languageId)

 //  console.log(emails, 'all email that received the message')

 const subject =
  body.taskType === 1
   ? 'Ændring på Fremmøde booking fra Sprogteam'
   : 'Bestilling på Telefon booking fra Sprogteam'

 try {
  // send mail to customer
  ejs.renderFile(
   __dirname + '/templates/anonymous.html',
   { body, subject },
   (err, data) => {
    if (err) {
     console.log(err, 'unable to send anonymous emails')
    } else {
     var mailOptions = {
      from: EMAILUSER,
      to: NOREPLY,
      bcc: emails,
      subject: subject,
      html: data,
     }

     transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
       return console.log('unable to send anonymous emails', error)
      }
      console.log('Interpreter have been notified of new task')
     })
    }
   }
  )

  // send mail to translator
 } catch (error) {
  console.log('unable to send anonymous emails', error)
 }
}

module.exports = {
 bookingConfirmation: bookingConfirmation,
 passwordReset: passwordReset,
 notification: notification,
 bookingCancelation: bookingCancelation,
 bookingTimeExrension: bookingTimeExrension,
 bookingReminderMail,
 feedbackMail,
 accountDeleteMail,
 createAccount,
 sendEmail,
 newAnonymousBookingEmail,
 bookingConfirmationTranslator,
}
