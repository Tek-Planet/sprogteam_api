var config = require('../dbconfig')
const sql = require('mssql')
const table_name = 'Payment'
const axios = require('axios').default
const dotenv = require('dotenv')
dotenv.config()

const { CLIENT_ID, CLIENT_SECRET, STRIPE_KEY } = process.env
// console.log(CLIENT_ID, 'The CLient ID')

const stripe = require('stripe')(STRIPE_KEY)

async function addPaymentInfo(order) {
 //    note date created will be added if the system does not auto addd it
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`INSERT INTO ${table_name}
                  (BookingID, payerId, paymentId, paymentStatus)
                  VALUES (${order.BookingID}, '${order.payerId}',  '${order.paymentId}',
                  ${order.paymentStatus})`)

  let msg
  if (query.rowsAffected[0] === 1) msg = 'success'
  else msg = 'error'

  return {
   code: 200,
   msg: msg,
  }
 } catch (err) {
  console.log(err)
  return {
   code: 404,
   msg: 'failed',
  }
 }
}

async function transferFund(body) {
 //    note date created will be added if the system does not auto addd it
 try {
  var token = await getAuthToken()
  if (token === null) {
   return {
    code: 400,
    msg: 'unable to process this payment',
   }
  }

  var reqBody = {
   sender_batch_header: {
    sender_batch_id: new Date().toISOString(),
    recipient_type: 'EMAIL',
    email_subject: 'You have money!',
    email_message: 'You received a payment. Thanks for using our service!',
   },
   items: [
    {
     amount: {
      value: body.amount,
      currency: 'DKK',
     },
     sender_item_id: '201403140001',
     recipient_wallet: 'PAYPAL',
     receiver: body.receiverId,
    },
   ],
  }

  const response = await axios({
   method: 'post',
   url: 'https://api-m.sandbox.paypal.com/v1/payments/payouts',
   data: reqBody,
   headers: {
    Authorization: token,
    'Content-Type': 'application/json',
   },
  })

  if (response.status === 201) {
   const { payout_batch_id, batch_status } = response.data.batch_header
   const dbBody = {
    payout_batch_id,
    batch_status,
    paymentId: body.receiverId,
    userId: body.Id,
    createdAt: new Date().toISOString(),
    amount: body.amount,
   }

   const resDb = await addPayout(dbBody)
   var msg
   if (resDb === 'success')
    msg = 'payment successful and copy added to database'
   else
    msg =
     'payment successful, uable to add copy to database please do so manually'
   return {
    code: 201,
    msg: msg,
    details: dbBody,
   }
  } else {
   return {
    code: 400,
    msg: 'unable to process this payment',
   }
  }
 } catch (err) {
  console.log(err)
  return null
 }
}

async function addPayout(order) {
 //    note date created will be added if the system does not auto addd it
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`INSERT INTO Payout
                  (payoutbBatchId, status, paymentId, userId, amount, createdAt)
                  VALUES ('${order.payout_batch_id}', 'success', '${order.paymentId}', '${order.userId}',
                  '${order.amount}', '${order.createdAt}'
                 )`)

  let msg
  if (query.rowsAffected[0] === 1) msg = 'success'
  else msg = 'error'

  return msg
 } catch (err) {
  console.log(err)
  return null
 }
}

async function getAuthToken() {
 //    note date created will be added if the system does not auto addd it
 try {
  var body = {
   grant_type: 'client_credentials',
  }

  body = new URLSearchParams(body)
  const res = await axios({
   method: 'post',
   url: 'https://api-m.sandbox.paypal.com/v1/oauth2/token',
   data: body,
   headers: { Accept: 'application/json', 'Accept-Language': 'en_US' },
   auth: {
    username: CLIENT_ID,
    password: CLIENT_SECRET,
   },
  })

  // const msg = 'Bearer ' + res?.data?.access_token

  // return { msg }
 } catch (err) {
  // console.log(err)
  return null
 }
}

async function getClientSecretKey(req, res) {
 // Use an existing Customer ID if this is a returning customer.

 try {
  const body = req.body

  let price = parseFloat(body.amount)
  var amount = 100 * price
  const customer = await stripe.customers.create()
  const ephemeralKey = await stripe.ephemeralKeys.create(
   { customer: customer.id },
   { apiVersion: '2020-08-27' }
  )
  const paymentIntent = await stripe.paymentIntents.create({
   amount,
   currency: body.currrency,
   customer: customer.id,
   automatic_payment_methods: {
    enabled: true,
   },
  })

  res.status(200).json({
   paymentIntent: paymentIntent.client_secret,
   ephemeralKey: ephemeralKey.secret,
   customer: customer.id,
   publishableKey:
    'pk_test_51H7dhKIIFaIFWb8DibhnahU1Fct1pIwtMI1rCppJAnn0NRJalw1x5eNZoQ6kLCcRKWsKKjsuehF1fL6QpdlQorgm00pVgb8E3d',
  })
 } catch (error) {
  res.status(500).json({
   message: error,
   error: true,
  })
 }
}

// getClientSecretKey(body)

module.exports = {
 addPaymentInfo,
 getAuthToken,
 transferFund,
 getClientSecretKey,
}
