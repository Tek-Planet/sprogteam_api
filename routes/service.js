const express = require('express')
const router = express.Router()
const servicesOperations = require('../controllers/services')
const fbAuth = require('../util/fbAuth')

router.route('/services').post(fbAuth, (request, response) => {
 let data = { ...request.body }
 servicesOperations
  .addService(data)
  .then((result) => {
   response.json(result)
  })
  .catch((error) => {
   response
    .status(500)
    .json({ error: 'An error occurred while fetching user data.' })
  })
})
//delete service
router
 .route('/services/:userId/:serviceId')
 .delete(fbAuth, (request, response) => {
  servicesOperations
   .delService(request.params.userId, request.params.serviceId)
   .then((result) => {
    response.json(result)
   })
   .catch((error) => {
    response
     .status(500)
     .json({ error: 'An error occurred while fetching user data.' })
   })
 })

router.get(
 '/services/myservices',
 fbAuth,
 servicesOperations.getInterpreterServices
)

router.get('/services/subservices', fbAuth, servicesOperations.getSubServices)

router.get(
 '/services/servicecharge',
 fbAuth,
 servicesOperations.getServiceCharge
)

router.route('/services').get((request, response) => {
 servicesOperations
  .getServices()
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
