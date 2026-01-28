const express = require('express')
const router = express.Router()
const msgOperations = require('../controllers/messages')

const multer = require('multer'),
 inMemoryStorage = multer.memoryStorage(),
 uploadStrategy = multer({ storage: inMemoryStorage }).single('image')

router.post('/chats/upload', uploadStrategy, (request, response) => {
 let file = { ...request.body }
 msgOperations.upload(file).then((result) => {
  console.log(result, 'the returneded data')
  response.json(result)
 })
})

// get all chats
router.route('/chats/:channelId').get((request, response) => {
 msgOperations.getChats(request.params.channelId).then((result) => {
  response.json(result)
 })
})
// add new chat
router.route('/chats').post((request, response) => {
 let chat = { ...request.body }
 msgOperations.addChats(chat).then((result) => {
  response.json(result)
 })
})
// add chat : 15
router.route('/messages/read').put((request, response) => {
 let order = { ...request.body }
 msgOperations.setAsRead(order).then((result) => {
  response.json(result)
 })
})

// add chat : 15
router.route('/messages').post((request, response) => {
 let order = { ...request.body }
 msgOperations.addInbox(order).then((result) => {
  response.json(result)
 })
})

router.route('/messages').put((request, response) => {
 let order = { ...request.body }
 msgOperations.setLastMsg(order).then((result) => {
  response.json(result)
 })
})

// get inbox list
router.route('/messages').get((request, response) => {
 const { Id } = response?.locals

 msgOperations.getInbox(Id).then((result) => {
  response.json(result)
 })
})

router.route('/messages/:userId').get((request, response) => {
 const { Id } = response?.locals
 const { userId } = request.params

 msgOperations.getInboxId(Id, userId).then((result) => {
  response.json(result)
 })
})

// update the status of

router.route('/messages').delete((request, response) => {
 msgOperations.deleteAll().then((result) => {
  response.json(result)
 })
})

module.exports = router
