const express = require('express')
const router = express.Router()
const quoteController = require('../controllers/quote')

router.get('/', quoteController.getMyQuotes)
router.get('/open', quoteController.getOpenQuotes)
router.post('/', quoteController.createQuote)
router.delete('/:id', quoteController.deleteQuote)
router.put('/', quoteController.updateQuote)
router.post('/details', quoteController.createQuoteDetails)
router.get('/details/:quoteId', quoteController.getAllQuoteDetails)

module.exports = router
