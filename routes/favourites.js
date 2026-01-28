const express = require('express')
const router = express.Router()
const fouvouriteOperations = require('../controllers/fouvourite')

// add favourite : 8
router.route('/favourites').post((request, response) => {
 let order = { ...request.body }

 fouvouriteOperations
  .addFavourites(order)
  .then((result) => {
   response.json(result)
  })
  .catch((error) => {
   response.status(500).json({ error: 'An error occurred ' + error.message })
  })
})

// fetch favourite : 9
router.route('/favourites').get((request, response) => {
 const { Id } = response?.locals
 fouvouriteOperations
  .getFavourites(Id)
  .then((result) => {
   response.json(result)
  })
  .catch((error) => {
   response.status(500).json({ error: 'An error occurred ' + error.message })
  })
})

// detete favourite from list : 10
router.route('/favourites/:interpreterId').delete((request, response) => {
 const { Id } = response?.locals

 fouvouriteOperations
  .deleteFavourite(Id, request.params.interpreterId)
  .then((result) => {
   response.json(result)
  })
  .catch((error) => {
   response.status(500).json({ error: 'An error occurred ' + error.message })
  })
})

module.exports = router
