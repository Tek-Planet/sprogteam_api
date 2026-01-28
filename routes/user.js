const express = require('express')
const router = express.Router()
const userOperations = require('../controllers/user')
const fbAuth = require('../util/fbAuth')

router.get('/users', fbAuth, (request, response) => {
 const { Id } = response?.locals

 userOperations
  .getUser(Id)
  .then((result) => {
   response.json(result)
  })
  .catch((error) => {
   response
    .status(500)
    .json({ error: 'An error occurred while fetching user data.' })
  })
})

// search
router.get('/users/search', fbAuth, (request, response) => {
 const { country, language } = request.query
 userOperations.searchTranslators(country, language).then((result) => {
  response.json(result)
 })
})

// operations on the user tab le
// route for retriving single user record by mail : 1
router.get('/users/:id', fbAuth, (request, response) => {
 userOperations
  .getUser(request.params.id)
  .then((result) => {
   response.json(result)
  })
  .catch((error) => {
   response
    .status(500)
    .json({ error: 'An error occurred while fetching user data.' })
  })
})

// minimal user details
router.get('/users/details/:id', (request, response) => {
 userOperations
  .getDetails(request.params.id)
  .then((result) => {
   response.json(result)
  })
  .catch((error) => {
   console.log('erro')
   response
    .status(500)
    .json({ error: 'An error occurred while fetching user data.' })
  })
})

// add price for translators

router.post('/users/fees', fbAuth, (request, response) => {
 let user = { ...request.body }
 userOperations
  .addPricesTranslator(user)
  .then((result) => {
   response.json(result)
  })
  .catch((error) => {
   response
    .status(500)
    .json({ error: 'An error occurred while fetching user data.' })
  })
})

// add price for translators

router.post('/users/feescustomer', fbAuth, (request, response) => {
 let user = { ...request.body }
 userOperations
  .addPricesCustomer(user)
  .then((result) => {
   response.json(result)
  })
  .catch((error) => {
   response
    .status(500)
    .json({ error: 'An error occurred while fetching user data.' })
  })
})

// get translators by country

router.get('/users/translators/:country', fbAuth, (request, response) => {
 userOperations
  .getInterpretersByOnlyCountry(request.params.country)
  .then((result) => {
   response.json(result)
  })
})

// route to get all interpreters : 3
router
 .route('/users/interpreters/:latitude/:longitude/:serviceId')
 .get((request, response) => {
  userOperations
   .getInterpretersByServiceId(
    request.params.latitude,
    request.params.longitude,
    request.params.serviceId
   )
   .then((result) => {
    response.json(result)
   })
 })
// get interpreters by serviceId and location

// get interpreters by serviceId and country
router
 .route('/users/interpretersbycountry/:serviceId/:country')
 .get((request, response) => {
  userOperations
   .getInterpretersByCountry(request.params.serviceId, request.params.country)
   .then((result) => {
    response.json(result)
   })
 })

// updadte image url
// router.route('/users').put((request, response) => {
//  let data = { ...request.body }
//  userOperations
//   .updateData(data)
//   .then((result) => {
//    response.json(result)
//   })
//   .catch((error) => {
//    response
//     .status(500)
//     .json({ error: 'An error occurred while fetching user data.' })
//   })
// })

// update profile picture route
router.route('/users/picture', fbAuth).put((request, response) => {
 let data = { ...request.body }
 userOperations
  .updatePicture(data)
  .then((result) => {
   response.json(result)
  })
  .catch((error) => {
   response
    .status(500)
    .json({ error: 'An error occurred while fetching user data.' })
  })
})

// update reocrds
router.put('/users', fbAuth, userOperations.updateRecord)

// update rating column
router.put('/users/rating', fbAuth, (request, response) => {
 let data = { ...request.body }
 userOperations
  .updateRating(data)
  .then((result) => {
   response.json(result)
  })
  .catch((error) => {
   response
    .status(500)
    .json({ error: 'An error occurred while fetching user data.' })
  })
})

// adding user role

router.post('/users/roles', fbAuth, (request, response) => {
 let data = { ...request.body }
 userOperations
  .addRole(data)
  .then((result) => {
   response.json(result)
  })
  .catch((error) => {
   response
    .status(500)
    .json({ error: 'An error occurred while fetching user data.' })
  })
})

// add location

router.route('/location').post((request, response) => {
 let data = { ...request.body }
 userOperations
  .addLocation(data)
  .then((result) => {
   response.json(result)
  })
  .catch((error) => {
   response
    .status(500)
    .json({ error: 'An error occurred while fetching user data.' })
  })
})

// delete user account
router.delete('/users/:id', fbAuth, (request, response) => {
 userOperations
  .deleteAccount(request.params.id)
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
