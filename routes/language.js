const express = require('express')
const router = express.Router()
const languageOperations = require('../controllers/language')
const fbAuth = require('../util/fbAuth')

// language section
// fetch all language : 7
router.route('/languages').get((request, response) => {
 languageOperations
  .getLanguages()
  .then((result) => {
   response.json(result)
  })
  .catch((error) => {
   response
    .status(500)
    .json({ error: 'An error occurred while fetching user data.' })
  })
})

// get language of an interpreter

router.route('/languages/:userId/:email').get((request, response) => {
 languageOperations
  .getInterpreterLanguage(request.params.userId, request.params.email)
  .then((result) => {
   response.json(result)
  })
  .catch((error) => {
   response
    .status(500)
    .json({ error: 'An error occurred while fetching user data.' })
  })
})

// add language
router.post('/languages', (request, response) => {
 let order = { ...request.body }
 languageOperations
  .addLanguage(order)
  .then((result) => {
   response.json(result)
  })
  .catch((error) => {
   response
    .status(500)
    .json({ error: 'An error occurred while fetching user data.' })
  })
})

// detete language from list : 10
router.delete('/languages/:languageId', fbAuth, (request, response) => {
 const { Id, isInterpreter, Email } = response?.locals

 languageOperations
  .delLanguage(Email, request.params.languageId)
  .then((result) => {
   response.json(result)
  })
  .catch((error) => {
   response
    .status(500)
    .json({ error: 'An error occurred while fetching user data.' })
  })
})

module.exports = router
