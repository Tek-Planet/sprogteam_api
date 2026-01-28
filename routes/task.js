const express = require('express')
const router = express.Router()
const tasksOperations = require('../controllers/tasks')
const fbAuth = require('../util/fbAuth')


router.route('/tasks').post((request, response) => {
  let data = { ...request.body }
  tasksOperations.addTask(data).then((result) => {
   response.json(result)
  })
 })





module.exports = router
