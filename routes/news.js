const express = require('express')
const router = express.Router()
const newsOperation = require('../controllers/news')

router.get('/rules/:column', newsOperation.getRules)

module.exports = router
