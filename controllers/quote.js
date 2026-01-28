const { Quotes, QuotesDetail, AspNetUsers } = require('../models')
const table_name = 'Quotes'
var config = require('../dbconfig')
const sql = require('mssql')
const mailOperation = require('../controllers/mail')

async function createQuote(req, res) {
 try {
  const quote = req.body

  let result = await Quotes.create(quote)

  //   send email notification
  if (!quote.IsAnonymous) {
   const path = __dirname + '/templates/quote.html'
   mailOperation.sendEmail(path, quote, 'Quote Request')
   // only send mail of it is not anonymous quote
  }

  return res.status(201).json(result)
 } catch (error) {
  console.log('error creating quote ', error)
  return res.status(500).json({
   message: error,
   error: true,
  })
 }
}

async function getMyQuotes(req, res) {
 const { Id, isInterpreter } = res?.locals
 let transQuery = null

 try {
  let pool = await sql.connect(config)
  let queryString = `
            SELECT [QuoteID], [ClientId], [TranslatorId], [Title], [DeadlineDate], ${table_name}.[ServiceId], 
            [EstimatedBudget], [Descriptions], [QuoteFile], ${table_name}.[FromLanguageId], ${table_name}.[ToLanguageId], ${table_name}.[SubServiceId], 
            [QuoteStatusId], [IsActive], [CreateBy], [CreateDate], [UpdateBy], [UpdateDate], [GID], 
            [TranslatorServiceChargePer], [TranslatorServiceChargeAmount], [TranslatorAmount], [TotalAmount], 
            [IsPaymentPaid], [PaymentTransactionId], [DeadlineNewDate], [VerificationFile], 
            [CustomerServiceChargePer], [CustomerServiceChargeAmount], [CustomerAmount], [AcceptAmount], 
            [DeadlineTime], [DeadlineNewTime], [CurrencyId], [user].[FirstName], [user].[LastName],
            FL.LanguagesName AS FromLanguageName, SC.ServiceName, SC.ServiceNameDK,
            TL.LanguagesName AS ToLanguageName
            FROM [Quotes] AS [Quotes] 
            LEFT JOIN Languages FL ON ${table_name}.FromLanguageId = FL.LanguagesID
            LEFT JOIN Languages TL ON ${table_name}.ToLanguageId = TL.LanguagesID
            LEFT JOIN Services SC ON ${table_name}.ServiceId = SC.ServiceId

           
            `

  const genQuery =
   queryString +
   ` 
            LEFT OUTER JOIN [AspNetUsers] AS [user] ON [Quotes].TranslatorId = [user].[id] 
            WHERE [Quotes].CreateBy = '${Id}'`

  if (isInterpreter) {
   transQuery =
    queryString +
    ` 
                LEFT OUTER JOIN [AspNetUsers] AS [user] ON [Quotes].CreateBy = [user].[id]
                WHERE [Quotes].TranslatorId = '${Id}' `
  }

  const [genQueryResult, transQueryResult] = await Promise.all([
   pool.request().query(genQuery),
   transQuery ? pool.request().query(transQuery) : null,
  ])

  let genData = genQueryResult.recordsets[0]
  let transData = transQueryResult ? transQueryResult.recordsets[0] : []

  // Merging the results
  let mergedData = genData.concat(transData)

  return res.status(200).json(mergedData)
 } catch (err) {
  console.log(err)
  return res.status(500).json({
   message: err,
  })
 }
}

async function updateQuote(req, res) {
 try {
  const body = req.body

  const QuoteID = req.body.recordId || req.body.QuoteID
  const [count, [updatedRecord]] = await Quotes.update(body, {
   where: {
    QuoteID: QuoteID,
   },
   returning: true, // This option returns the updated record
  })
  if (count > 0 && updatedRecord) {
   // The update was successful, and updatedRecord contains the updated data
   res.status(200).json(updatedRecord)
  } else {
   // No records were updated
   res.status(404).json({
    message: 'Record not found or not updated',
    error: true,
   })
  }
 } catch (error) {
  console.log(error)
  res.status(500).json({
   message: error,
   error: true,
  })
 }
}

// QuiteDetails Operations
async function createQuoteDetails(req, res) {
 try {
  const quoteDetail = req.body

  let result = await QuotesDetail.create(quoteDetail)

  return res.status(201).json(result)
 } catch (error) {
  console.log('error creating quote ', error)
  return res.status(500).json({
   message: error,
   error: true,
  })
 }
}

async function getAllQuoteDetails(req, res) {
 const quoteId = req.params.quoteId
 try {
  const result = await QuotesDetail.findAll({
   where: {
    QuoteId: quoteId,
   },
   include: [
    { model: AspNetUsers, as: 'user', attributes: ['FirstName', 'LastName'] },
   ],
  })
  res.status(200).json(result)
 } catch (error) {
  console.log(error)
  res.status(500).json({
   message: 'error occured while fetching activity',
  })
 }
}

// get open quotes

async function getOpenQuotes(req, res) {
 const joinColumn = 'CreateBy'
 const conditionColumn = 'TranslatorId'

 try {
  let pool = await sql.connect(config)
  let query = await pool.request()
   .query(`SELECT [QuoteID], [ClientId], [TranslatorId], [Title], [DeadlineDate], [ServiceId], 
      [EstimatedBudget], [Descriptions], [QuoteFile], [FromLanguageId], [ToLanguageId], [SubServiceId], 
      [QuoteStatusId], [IsActive], [CreateBy], [CreateDate], [UpdateBy], [UpdateDate], [GID], 
      [TranslatorServiceChargePer], [TranslatorServiceChargeAmount], [TranslatorAmount], [TotalAmount], 
      [IsPaymentPaid], [PaymentTransactionId], [DeadlineNewDate], [VerificationFile], 
      [CustomerServiceChargePer], [CustomerServiceChargeAmount], [CustomerAmount], [AcceptAmount], 
      [DeadlineTime], [DeadlineNewTime], [CurrencyId], [user].[FirstName], [user].[LastName]
      FROM [Quotes] AS [Quotes] LEFT OUTER JOIN [AspNetUsers] 
      AS [user] ON ${table_name}.${joinColumn} = [user].[id] WHERE ${table_name}.${conditionColumn} IS null AND QuoteStatusId = 1
      AND   ${table_name}.DeadlineDate > CURRENT_TIMESTAMP`)

  let data = query.recordsets[0]

  return res.status(200).json(data)
 } catch (err) {
  console.log(err)
  return res.status(500).json({
   message: err,
  })
 }
}

async function deleteQuote(req, res) {
 try {
  const id = req.params.id

  const result = await Quotes.destroy({
   where: {
    QuoteID: id,
   },
  })

  if (result) {
   res.status(200).json({
    message: 'record deleted successfully!!!',
    activity: result,
    error: false,
   })
  } else {
   res.status(400).json({
    message: 'Unable to update record',
    error: true,
   })
  }
 } catch (error) {
  console.log(error)
  res.status(500).json({
   message: error,
   error: true,
  })
 }
}

module.exports = {
 getMyQuotes,
 createQuote,
 updateQuote,
 createQuoteDetails,
 getAllQuoteDetails,
 getOpenQuotes,
 deleteQuote,
}
