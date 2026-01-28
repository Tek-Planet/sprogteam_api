const express = require('express')
const router = express.Router()
const orderOperations = require('../controllers/booking')

router.route('/orders').post((request, response) => {
 let order = { ...request.body }
 orderOperations
  .addBooking(order)
  .then((result) => {
   response.json(result)
  })
  .catch((error) => {
   response.status(500).json({ error: 'An error occurred.' })
  })
})

// edit a booking
router.put('/orders', orderOperations.updateBooking)

// THis is used for offer manipulations
router.route('/orders/apply').put((request, response) => {
 let order = { ...request.body }
 orderOperations
  .editBookingApplied(order)
  .then((result) => {
   response.json(result)
  })
  .catch((error) => {
   response.status(500).json({ error: 'An error occurred.' })
  })
})

// route to accept posted request
router.route('/orders/request/accept').put((request, response) => {
 let order = { ...request.body }
 orderOperations
  .acceptRequest(order)
  .then((result) => {
   response.json(result)
  })
  .catch((error) => {
   response.status(500).json({ error: 'An error occurred.' })
  })
})

// edit a booking bell status
// upadte booking status : 6
router.route('/orders/:column/:value/:id').put((request, response) => {
 orderOperations
  .updateBookingColumn(
   request.params.column,
   request.params.value,
   request.params.id
  )
  .then((result) => {
   response.json(result)
  })
  .catch((error) => {
   response.status(500).json({ error: 'An error occurred.' })
  })
})

router.route('/orders/extension').put((request, response) => {
 let order = { ...request.body }
 orderOperations
  .extension(order)
  .then((result) => {
   response.json(result)
  })
  .catch((error) => {
   response.status(500).json({ error: 'An error occurred.' })
  })
})

// update the booking timeendtable with user response

router.route('/orders/newtime').put((request, response) => {
 let order = { ...request.body }
 orderOperations
  .changeNewTimeStatus(order)
  .then((result) => {
   response.json(result)
  })
  .catch((error) => {
   response.status(500).json({ error: 'An error occurred.' })
  })
})

// get user booking records : 5
router.route('/orders').get((request, response) => {
 const { Id, isInterpreter, Email } = response?.locals

 const column = isInterpreter ? 'InterpreterID' : 'CreateBy'

 orderOperations
  .getBookings(column, Id, Email)
  .then((result) => {
   response.json(result)
  })
  .catch((error) => {
   response.status(500).json({ error: 'An error occurred.' })
  })
})

// GET SINGLE BOOKING ITEM
router.route('/order/:id').get((request, response) => {
 orderOperations
  .getBooking(request.params.id)
  .then((result) => {
   response.json(result)
  })
  .catch((error) => {
   response.status(500).json({ error: 'An error occurred.' })
  })
})

// delete bookinig
// get user booking records : 5
router.route('/orders/:id').delete((request, response) => {
 orderOperations
  .deleteBooking(request.params.id)
  .then((result) => {
   response.json(result)
  })
  .catch((error) => {
   response.status(500).json({ error: 'An error occurred.' })
  })
})

// upadte booking status : 6
router.route('/orders/:status/:id').put((request, response) => {
 orderOperations
  .updateStatus(request.params.status, request.params.id)
  .then((result) => {
   response.json(result)
  })
  .catch((error) => {
   response.status(500).json({ error: 'An error occurred.' })
  })
})

// // update booking interpreter id to anonymous after rejection

router.route('/orders/anonymous').put((request, response) => {
 let data = { ...request.body }
 orderOperations
  .changeInterPreterToAnonymous(data)
  .then((result) => {
   response.json(result)
  })
  .catch((error) => {
   response.status(500).json({ error: 'An error occurred.' })
  })
})

// this method is used to change booking raiting status
router.route('/orders/:id').put((request, response) => {
 orderOperations
  .setRated(request.params.id)
  .then((result) => {
   response.json(result)
  })
  .catch((error) => {
   response.status(500).json({ error: 'An error occurred.' })
  })
})

// addd reject to table

router.route('/orders/rejected').post((request, response) => {
 let order = { ...request.body }
 orderOperations
  .updateRejected(order)
  .then((result) => {
   response.json(result)
  })
  .catch((error) => {
   response.status(500).json({ error: 'An error occurred.' })
  })
})

// route to add a user booking request

router.route('/request').post((request, response) => {
 let order = { ...request.body }
 requestOperations
  .addRequest(order)
  .then((result) => {
   response.json(result)
  })
  .catch((error) => {
   response.status(500).json({ error: 'An error occurred.' })
  })
})

//check if the interpreter is available
router.route('/order/available/:st/:et/:id').get((request, response) => {
 orderOperations
  .checkAvailability(request.params.st, request.params.et, request.params.id)
  .then((result) => {
   response.json(result)
  })
  .catch((error) => {
   response.status(500).json({ error: 'An error occurred.' })
  })
})

// get open bookings

router.get('/orders/open/:userLanguagesToTuple/:genderId', orderOperations.getOpenBookings)

module.exports = router
