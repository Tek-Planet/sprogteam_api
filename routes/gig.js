const express = require('express')
const router = express.Router()
const gigOperation = require('../controllers/gig')
const fbAuth = require('../util/fbAuth')

router.get('/', fbAuth, gigOperation.getMyGigs)

router.post('/', fbAuth, gigOperation.createGig)

router.get('/mostordered', fbAuth, gigOperation.getHighestOrderedGigs)

router.get('/search', gigOperation.searchGigs)

router.get('/:serviceId', gigOperation.getGigsByServiceId)

router.get('/others/:userId', gigOperation.getGigsByUserId)

router.delete('/:gigId', fbAuth, gigOperation.removeGig)

router.put('/', fbAuth, gigOperation.updateGig)

// router.route('/gig').post((request, response) => {
//  let data = { ...request.body }
//  gigOperation.addGig(data).then((result) => {
//   response.json(result)
//  })
// })

// //edit  gig operations
// router.route('/gig').put((request, response) => {
//  let data = { ...request.body }
//  gigOperation.editGig(data).then((result) => {
//   response.json(result)
//  })
// })

// // get stuff

// router.route('/gig').get((request, response) => {
//  const { Id } = response?.locals
//  gigOperation.getGigs('568a9737-e3cc-4ee7-b6b0-7b0ae8b90303').then((result) => {
//   response.json(result)
//  })
// })

// // search stuuf
// router.route('/gig/search/:filter').get((request, response) => {
//  gigOperation.searchGigs(request.params.filter).then((result) => {
//   response.json(result)
//  })
// })

// // gigs with profile
// router.route('/gig/searchprofile/:filter').get((request, response) => {
//  gigOperation.searchGigsProfile(request.params.filter).then((result) => {
//   response.json(result)
//  })
// })

// // delete gfs
// router.route('/gig/:gigId/:userId').delete((request, response) => {
//  gigOperation
//   .removeGig(request.params.gigId, request.params.userId)
//   .then((result) => {
//    response.json(result)
//   })
// })

module.exports = router
