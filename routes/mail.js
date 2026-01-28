const express = require('express')
const router = express.Router()
const mailOperation = require('../controllers/mail')

router.post('/', mailOperation.createAccount)

router.route('/confirmbooking').post((request, response) => {
 let data = { ...request.body }
 mailOperation.bookingConfirmation(data).then((result) => {
  response.json(result)
 })
})

router.route('/confirmbookingtranslator').post((request, response) => {
 let data = { ...request.body }
 mailOperation.bookingConfirmationTranslator(data).then((result) => {
  response.json(result)
 })
})

// booking cancelation mail

router.route('/cancelation').post((request, response) => {
 let data = { ...request.body }
 mailOperation.bookingCancelation(data).then((result) => {
  response.json(result)
 })
})

// mail extension

router.route('/extension').post((request, response) => {
 let data = { ...request.body }
 mailOperation.bookingTimeExrension(data).then((result) => {
  response.json(result)
 })
})

//password rest code

router.post('/resetpassword', mailOperation.passwordReset)
// send feeedback mail to customer admin

router.route('/feedback').post((request, response) => {
 let data = { ...request.body }
 mailOperation.feedbackMail(data).then((result) => {
  response.json(result)
 })
})

// notification sectio
router.route('/notification').post((request, response) => {
 let data = { ...request.body }
 mailOperation.notification(data).then((result) => {
  response.json(result)
 })
})

// anonymous email

router.post('/anonymous', mailOperation.newAnonymousBookingEmail)

module.exports = router
