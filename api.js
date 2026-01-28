const orderOperations = require('./controllers/booking')

const requestOperations = require('./controllers/request')
const applyOperations = require('./controllers/application')
const mailOperation = require('./controllers/mail')
const paymentOperation = require('./controllers/payment')
const packageOperation = require('./controllers/package')
const docOperation = require('./controllers/document')
const availabilityOperation = require('./controllers/availability')
const feedbackOperation = require('./controllers/feedback')
const userOperation = require('./controllers/user')
const tokenOperation = require('./controllers/token')

// routes

const schedule = require('node-schedule')
const dotenv = require('dotenv')
dotenv.config()

var express = require('express')
const { createServer } = require('http')
const { Server } = require('socket.io')
var bodyParser = require('body-parser')
var cors = require('cors')
var app = express()
const httpServer = createServer(app)
const io = new Server(httpServer, {
 /* options */
})
const jwt = require('jsonwebtoken')
var router = express.Router()
var authRouter = express.Router()
authRouter.use(express.static(__dirname + '/public'))

const fbAuth = require('./util/fbAuth')
const ratingRoutes = require('./routes/rating')
const userRoutes = require('./routes/user')
const languageRoutes = require('./routes/language')
const orderRoutes = require('./routes/order')
const favouritesRoutes = require('./routes/favourites')
const messageRoutes = require('./routes/message')
const gigRoutes = require('./routes/gig')
const quoteRoutes = require('./routes/quote')
const writtenRoutes = require('./routes/written')
const mailRoutes = require('./routes/mail')
const skillRoutes = require('./routes/skills')
const paymentRoutes = require('./routes/payment')
const serviceRoutes = require('./routes/service')
const newsRoutes = require('./routes/news')
const taskRoutes = require('./routes/task')

app.use(bodyParser.urlencoded({ extended: true }))
app.use(bodyParser.json({ limit: '20mb' }))
app.use(cors())

// hooking upw with routes
app.use('/auth', authRouter)
app.use('/api', router)
app.use('/mails', mailRoutes)

app.use('/api/gigs', gigRoutes)
app.use('/api', userRoutes)
app.use('/api', languageRoutes)
app.use('/api/skills', skillRoutes)
app.use('/api', ratingRoutes)
app.use('/api', serviceRoutes)

app.use('/api', fbAuth, orderRoutes)
app.use('/api', fbAuth, taskRoutes)
app.use('/api', fbAuth, favouritesRoutes)
app.use('/api', fbAuth, messageRoutes)
app.use('/api/written', fbAuth, writtenRoutes)
app.use('/api', fbAuth, paymentRoutes)

app.use('/api/news', fbAuth, newsRoutes)
// // sequlised routes
app.use('/api/quotes', quoteRoutes)

//
app.engine('html', require('ejs').renderFile)
app.set('view engine', 'html')

//middle ware for the 2way authentication

app.get('/', (req, res) => {
 res.send(
  'Welcome to Sprogteam API V2, Last updated on ' + new Date('2025-06-20')
 )
})

// generate sercer side tokens
authRouter.route('/login').post(async (request, response) => {
 let secret = request.headers['secret']

 let body = { ...request.body }

 let user = await userOperation.getAuthUserRecord(body.email)

 jwt.sign({ user }, secret, { expiresIn: '30d' }, (err, token) => {
  response.json({
   token,
   user,
  })
 })
})

// fect single user record to reset password
authRouter.route('/users/:id').get((request, response) => {
 userOperations.getUser(request.params.id).then((result) => {
  response.json(result)
 })
})

//payment routes

// end of payment routess

// operations on the booking table
//  route to add record : 4

// get all request that belongs to a user
router.route('/myrequest/:id').get((request, response) => {
 requestOperations.getMyRequests(request.params.id).then((result) => {
  response.json(result)
 })
})

// get all pending requests
router.route('/request/:id/:country').get((request, response) => {
 requestOperations
  .getRequests(request.params.id, request.params.country)
  .then((result) => {
   response.json(result)
  })
})

// change the status of pending booking
router.route('/request/:status/:id').put((request, response) => {
 requestOperations
  .updateStatus(request.params.status, request.params.id)
  .then((result) => {
   response.json(result)
  })
})

// this sextion is for the applications routes

// post route
router.route('/apply').post((request, response) => {
 let order = { ...request.body }
 applyOperations.apply(order).then((result) => {
  response.json(result)
 })
})

// get  the list of request a translator applied for
router.route('/myapplication/:id').get((request, response) => {
 applyOperations.getMyApplications(request.params.id).then((result) => {
  response.json(result)
 })
})

// task section
// add task

// emaail routes starts here
// booking confirmation mal

// gig operations

// package operation
router.route('/package').post((request, response) => {
 let data = { ...request.body }
 packageOperation.addPackage(data).then((result) => {
  response.json(result)
 })
})

router.route('/package').put((request, response) => {
 let data = { ...request.body }
 packageOperation.editPackage(data).then((result) => {
  response.json(result)
 })
})

// document section
// package operation
router.route('/document').post((request, response) => {
 let data = { ...request.body }
 docOperation.addDoc(data).then((result) => {
  response.json(result)
 })
})

// get a docuemnts from database
router.route('/document/:userId').get((request, response) => {
 docOperation.getDocs(request.params.userId).then((result) => {
  response.json(result)
 })
})

// payment sections
// payout
router.route('/payout').post((request, response) => {
 let data = { ...request.body }
 paymentOperation.transferFund(data).then((result) => {
  response.json(result)
 })
})

// avaialablity section
// add or remove availablty
router.route('/availability').post((request, response) => {
 let data = { ...request.body }
 availabilityOperation.addRemoveDay(data).then((result) => {
  response.json(result)
 })
})

// get availabilty
router.route('/availability/:userId').get((request, response) => {
 availabilityOperation.getDays(request.params.userId).then((result) => {
  response.json(result)
 })
})
// save feedaback route
router.route('/feedback').post((request, response) => {
 let data = { ...request.body }
 feedbackOperation.addFeedBack(data).then((result) => {
  response.json(result)
 })
})
// getfeedback
router.route('/feedback/:id').get((request, response) => {
 feedbackOperation.getFeedBack(request.params.id).then((result) => {
  response.json(result)
 })
})
// token section

router.route('/tokens').post((request, response) => {
 let data = { ...request.body }
 tokenOperation.addToken(data).then((result) => {
  response.json(result)
 })
})

io.on('connection', (socket) => {
 // ...
 socket.on('login', () => {
  // console.log('welcome ',userName, "let log you in")
 })

 socket.on('joinRoom', ({ InboxId }) => {
  console.log('joined ', InboxId)
  socket.join(InboxId)
 })

 socket.on('chat message', (msg, InboxId, body) => {
  const socketsInRoom = io.sockets.adapter.rooms.get(InboxId)

  if (socketsInRoom && socketsInRoom.size > 1) {
   // At least one other socket is connected, emit the chat message
   io.to(InboxId).emit('chat message', msg)
  } else {
   if (msg.recipient !== undefined && msg.Message !== null) {
    const path = __dirname + '/controllers/templates/chat.html'
    mailOperation.sendEmail(path, msg, 'Chat Notification')
   }
   // No other sockets in the room, send notification
   mailOperation.notification(body)
   // send email notification
  }
 })

 socket.on('disconnect', () => {
  // console.log('goodbye ')
 })
})

const rule = new schedule.RecurrenceRule()
rule.dayOfWeek = [0, 1, 2, 3, 4, 5, 6]
rule.hour = 0o6
rule.minute = 0o0
rule.tz = 'Etc/UTC'
const job = schedule.scheduleJob(rule, function () {
 orderOperations.bookingNotification()
})

var port = process.env.PORT || 8000
httpServer.listen(port)
console.log('API is runnning at ' + port)
process.removeAllListeners('warning')
