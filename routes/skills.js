const express = require('express')
const router = express.Router()
const skillsOperations = require('../controllers/skills')
const fbAuth = require('../util/fbAuth')

// skills section
// get all skilld from DB
router.get('/', (request, response) => {
 skillsOperations.getSkills().then((result) => {
  response.json(result)
 })
})

// get skill for an interpreter
router.get('/:userId/:email', (request, response) => {
 skillsOperations
  .getInterpreterSkills(request.params.userId, request.params.email)
  .then((result) => {
   response.json(result)
  })
})

// add skils
router.post('/', (request, response) => {
 let data = { ...request.body }
 skillsOperations.addSkill(data).then((result) => {
  response.json(result)
 })
})
// detete language from list : 10
router.delete('/:userId/:skillId', (request, response) => {
 skillsOperations
  .delSkill(request.params.userId, request.params.skillId)
  .then((result) => {
   response.json(result)
  })
})

module.exports = router
