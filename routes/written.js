const express = require('express')
const router = express.Router()
const quoteController = require('../controllers/written')

router.get('/', quoteController.getMyBookings)
router.post('/', quoteController.createBooking)
router.put('/', quoteController.updateBooking)

module.exports = router
