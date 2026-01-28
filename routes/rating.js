const express = require('express')
const ratingRoutes = express.Router()
const ratingOperation = require('../controllers/rating')

ratingRoutes.get('/ratings/:userId', ratingOperation.getRatings)

// rating section : 13
ratingRoutes.route('/ratings').post((request, response) => {
 let order = { ...request.body }
 ratingOperation.addRating(order).then((result) => {
  response.json(result)
 })
})

// fetch rating for interpreter : 14
ratingRoutes.route('/addColumn').get((request, response) => {
 ratingOperation.addcolumn().then((result) => {
  response.json(result)
 })
})

// fetch rating for interpreter : 14
ratingRoutes.route('/removeColumn').get((request, response) => {
 ratingOperation.removecolumn().then((result) => {
  response.json(result)
 })
})

module.exports = ratingRoutes
