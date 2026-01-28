const express = require('express')
const router = express.Router()
const paymentOperation = require('../controllers/payment')
const fbAuth = require('../util/fbAuth')

router.post('/payment', fbAuth, paymentOperation.getClientSecretKey)

module.exports = router
