var config = require('../dbconfig')
const sql = require('mssql')
const table_name = 'GiGs'
const { Op, Sequelize } = require('sequelize')

// new routes

const {
 Gigs,
 Language,
 Service,
 SubService,
 AspNetUsers,
} = require('../models')

async function getMyGigs(req, res) {
 const { Id } = res?.locals

 try {
  const result = await Gigs.findAll({
   where: {
    userId: Id,
   },
   include: [
    {
     model: Language,
     as: 'FromLanguage',
     attributes: ['LanguagesID', 'LanguagesName', 'LanguagesNameEng'],
    },
    {
     model: Language,
     as: 'ToLanguage',
     attributes: ['LanguagesID', 'LanguagesName', 'LanguagesNameEng'],
    },

    {
     model: Service,
     as: 'Service',
     attributes: [
      'ServiceID',
      'ServiceName',
      'ServiceNameDK',
      'LanguageRequire',
     ],
    },

    {
     model: SubService,
     as: 'SubService',
     attributes: ['SubServiceID', 'SubServiceName', 'SubServiceNameDK'],
    },
   ],
  })
  res.status(200).json(result)
 } catch (error) {
  console.log(error)
  res.status(500).json({
   message: 'error occured while fetching gig',
   error: error,
  })
 }
}

async function searchGigs(req, res) {
 const { filter = '' } = req.query

 const splitWord = filter.split(' ')
 const filterOne = splitWord[0]
 const filterTwo = splitWord.length > 1 ? splitWord[1] : null

 try {
  let gigs = await Gigs.findAll({
   attributes: [
    'ID',
    'title',
    'languageID',
    'description',
    'faq',
    'imgOne',
    'imgTwo',
    'imgThree',
    'status',
    'serviceId',
    'toLanguageID',
    'ActualCost',
    'CreateDate',
    'CurrencyId',
    'userId',
   ],
   include: [
    {
     model: AspNetUsers,
     as: 'user',
     attributes: [
      'ProfilePicture',
      'Email',
      'FirstName',
      'GenderId',
      'LastName',
      'Rating',
      'RatingNumber',
     ],
    },
    {
     model: Language,
     as: 'FromLanguage',
     attributes: ['LanguagesID', 'LanguagesName', 'LanguagesNameEng'],
    },
    {
     model: Language,
     as: 'ToLanguage',
     attributes: ['LanguagesID', 'LanguagesName', 'LanguagesNameEng'],
    },

    {
     model: Service,
     as: 'Service',
     attributes: [
      'ServiceID',
      'ServiceName',
      'ServiceNameDK',
      'LanguageRequire',
     ],
    },

    {
     model: SubService,
     as: 'SubService',
     attributes: ['SubServiceID', 'SubServiceName', 'SubServiceNameDK'],
    },
   ],
   where: {
    [Op.or]: [
     { title: { [Op.like]: `%${filterOne}%` } },
     { title: filterTwo ? { [Op.like]: `%${filterTwo}%` } : null },
    ].filter(Boolean), // Removes null from the array if filterTwo is null
   },
  })

  gigs = gigs.map((gig) => {
   if (gig.user.ProfilePicture) {
    gig.user.ProfilePicture = `data:image/png;base64,${Buffer.from(
     gig.user.ProfilePicture,
     'binary'
    ).toString('base64')}`
   } else {
    gig.user.ProfilePicture = 'default'
   }
   return gig
  })

  return res.status(200).json(gigs)
 } catch (err) {
  console.error(err)
  return res.status(500).json({ message: err.message })
 }
}

async function createGig(req, res) {
 try {
  const quote = req.body

  let result = await Gigs.create(quote)

  return res.status(201).json(result)
 } catch (error) {
  console.log('error creating gig ', error)
  return res.status(500).json({
   message: error,
   error: true,
  })
 }
}

async function getGigsByServiceId(req, res) {
 const { serviceId } = req.params
 const {
  country = '',
  fromLanguage = '',
  toLanguage = '',
  subServiceId = '',
 } = req.query

 try {
  let pool = await sql.connect(config)

  let queryString = `
            SELECT DISTINCT
                [user].[Id], [user].[About], [user].[City], [user].[State], [user].[Adresse], [user].[ProfilePicture],
                [user].[Email],[user].[FirstName],[user].[GenderId],[user].[LastName],[user].[Zipcode],
                [user].[Rating],[user].[RatingNumber],[user].[Country],[user].[CreateAt]
            FROM 
                [Gigs] AS [Gigs] 
                LEFT OUTER JOIN [AspNetUsers] AS [user] ON ${table_name}.[userId] = [user].[Id] 
            WHERE 
                ${table_name}.[serviceId] = ${serviceId}`

  if (country !== '') {
   queryString += ` AND [user].[Country] = '${country}' `
  }
  if (fromLanguage !== '') {
   queryString += ` AND ${table_name}.[languageID] = ${fromLanguage}`
  }
  if (toLanguage !== '') {
   queryString += ` AND ${table_name}.[toLanguageID] = ${toLanguage}`
  }
  if (subServiceId !== '') {
   queryString += ` AND ${table_name}.[SubServiceId] = ${subServiceId}`
  }

  // Exclude gigs with null user records
  queryString += ` AND [user].[Id] IS NOT NULL`

  let queryResult = await pool.request().query(queryString)
  let data = queryResult.recordsets[0]
  let users = []

  for (let user of data) {
   if (user.ProfilePicture !== null) {
    user.ProfilePicture = Buffer.from(user.ProfilePicture, 'binary').toString(
     'base64'
    )
    user.ProfilePicture = `data:image/png;base64,${user.ProfilePicture}`
   } else {
    user.ProfilePicture = 'default'
   }
   users.push(user)
  }

  return res.status(200).json(users)
 } catch (err) {
  return res.status(500).json({
   message: err,
   error: true,
  })
 }
}

// async function getGigsByUserId(req, res) {
//  const { userId } = req.params

//  try {
//   let pool = await sql.connect(config)
//   let query = await pool.request()
//    .query(` SELECT ${table_name}.[ID], ${table_name}.[title], ${table_name}.[languageID], ${table_name}.[description], ${table_name}.[faq],
//     ${table_name}.[imgOne], ${table_name}.[imgTwo], ${table_name}.[imgThree], ${table_name}.[status], ${table_name}.[serviceId],
//     ${table_name}.[toLanguageID], ${table_name}.[ActualCost], ${table_name}.[CreateDate],
//     ${table_name}.[CurrencyId],  ${table_name}.[userId]
//     FROM [Gigs] AS [Gigs]
//     WHERE ${table_name}.[userId] = '${userId}'`)

//   let data = query.recordsets[0]

//   return res.status(200).json(data)
//  } catch (err) {
//   // console.log(err)
//   return res.status(500).json({
//    message: err,
//    error: true,
//   })
//  }
// }

async function getGigsByUserId(req, res) {
 const { userId } = req.params
 const { serviceId = '' } = req.query

 try {
  let whereCondition = { userId: userId }

  // Check if serviceId is provided and add it to the where condition
  if (serviceId && serviceId !== '') {
   whereCondition.serviceId = serviceId
  }

  const result = await Gigs.findAll({
   where: whereCondition,
   include: [
    {
     model: Language,
     as: 'FromLanguage',
     attributes: ['LanguagesID', 'LanguagesName', 'LanguagesNameEng'],
    },
    {
     model: Language,
     as: 'ToLanguage',
     attributes: ['LanguagesID', 'LanguagesName', 'LanguagesNameEng'],
    },
    {
     model: Service,
     as: 'Service',
     attributes: [
      'ServiceID',
      'ServiceName',
      'ServiceNameDK',
      'LanguageRequire',
     ],
    },
    {
     model: SubService,
     as: 'SubService',
     attributes: ['SubServiceID', 'SubServiceName', 'SubServiceNameDK'],
    },
   ],
  })
  res.status(200).json(result)
 } catch (error) {
  console.log(error)
  res.status(500).json({
   message: 'error occurred while fetching gig',
   error: error,
  })
 }
}

async function searchGigsRaw(req, res) {
 const { filter = '' } = req.query
 console.log(filter)
 var splitWord = filter.split(' ')
 const filterOne = splitWord[0]
 const filterTwo = splitWord.length > 1 ? splitWord[1] : null

 var queryString =
  filterTwo !== null
   ? `  
   
   SELECT ${table_name}.[ID], ${table_name}.[title], ${table_name}.[languageID], ${table_name}.[description], ${table_name}.[faq], 
    ${table_name}.[imgOne], ${table_name}.[imgTwo], ${table_name}.[imgThree], ${table_name}.[status], ${table_name}.[serviceId],
    ${table_name}.[toLanguageID], ${table_name}.[ActualCost], ${table_name}.[CreateDate],
    ${table_name}.[CurrencyId], ${table_name}.[userId], 
    [user].[About], [user].[City], [user].[State], [user].[Adresse], [user].[ProfilePicture],
    [user].[Email],[user].[FirstName],[user].[GenderId],[user].[LastName],[user].[Zipcode],
    [user].[Rating],[user].[RatingNumber],[user].[Country],[user].[CreateAt]
    FROM [Gigs] AS [Gigs] LEFT OUTER JOIN [AspNetUsers] 
    AS [user] ON ${table_name}.[userId] = [user].[id]
   
    WHERE title LIKE '%${filterOne}%' 
     OR title LIKE '%${filterTwo}%' `
   : ` SELECT ${table_name}.[ID], ${table_name}.[title], ${table_name}.[languageID], ${table_name}.[description], ${table_name}.[faq], 
    ${table_name}.[imgOne], ${table_name}.[imgTwo], ${table_name}.[imgThree], ${table_name}.[status], ${table_name}.[serviceId],
    ${table_name}.[toLanguageID], ${table_name}.[ActualCost], ${table_name}.[CreateDate],
    ${table_name}.[CurrencyId], ${table_name}.[userId], 
    [user].[About], [user].[City], [user].[State], [user].[Adresse], [user].[ProfilePicture],
    [user].[Email],[user].[FirstName],[user].[GenderId],[user].[LastName],[user].[Zipcode],
    [user].[Rating],[user].[RatingNumber],[user].[Country],[user].[CreateAt]
    FROM [Gigs] AS [Gigs] LEFT OUTER JOIN [AspNetUsers] 
    AS [user] ON ${table_name}.[userId] = [user].[id]
 
    WHERE title LIKE '%${filterOne}%'  `

 //    note date created will be added if the system does not auto addd it
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(queryString)

  let data = query.recordsets[0]
  let gigs = []

  if (data.length > 0) {
   for (let gig of data) {
    if (gig.ProfilePicture !== null) {
     gig.ProfilePicture = Buffer.from(gig.ProfilePicture, 'binary').toString(
      'base64'
     )
     gig.ProfilePicture = `data:image/png;base64,${gig.ProfilePicture}`
    } else {
     gig.ProfilePicture = 'default'
    }
    gigs.push(gig)
   }
  }

  return res.status(200).json(gigs)
 } catch (err) {
  console.log(err)
  return res.status(500).json({
   message: err,
  })
 }
}

async function removeGig(req, res) {
 const { Id } = res?.locals
 const { gigId } = req.params
 try {
  let pool = await sql.connect(config)

  let msg

  let query = await pool.request().query(`
       DELETE 
       FROM ${table_name}
       WHERE ID = ${gigId} AND userId = '${Id}'
      `)

  if (query.rowsAffected[0] > 0) msg = 'Deleted'

  res.status(200).json({
   code: 201,
   msg: msg,
  })
 } catch (error) {
  console.log(error)
  res.status(500).json({
   message: 'error occured while fetching gig',
   error: error,
  })
 }
}

// update gig

async function updateGig(req, res) {
 try {
  const body = req.body

  const gigId = req.body.gigId
  const [count, [updatedRecord]] = await Gigs.update(body, {
   where: {
    ID: gigId,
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

async function getHighestOrderedGigs(req, res) {
 try {
  let gigs = await Gigs.findAll({
   attributes: [
    'ID',
    'title',
    'languageID',
    'description',
    'faq',
    'imgOne',
    'imgTwo',
    'imgThree',
    'status',
    'serviceId',
    'toLanguageID',
    'ActualCost',
    'CreateDate',
    'CurrencyId',
    'userId',
   ],
   include: [
    {
     model: AspNetUsers,
     as: 'user',
     attributes: [
      'About',
      'City',
      'State',
      'Adresse',
      'ProfilePicture',
      'Email',
      'FirstName',
      'GenderId',
      'LastName',
      'Zipcode',
      'Rating',
      'RatingNumber',
      'Country',
      'CreateAt',
     ],
    },
    {
     model: Language,
     as: 'FromLanguage',
     attributes: ['LanguagesID', 'LanguagesName', 'LanguagesNameEng'],
    },
    {
     model: Language,
     as: 'ToLanguage',
     attributes: ['LanguagesID', 'LanguagesName', 'LanguagesNameEng'],
    },

    {
     model: Service,
     as: 'Service',
     attributes: [
      'ServiceID',
      'ServiceName',
      'ServiceNameDK',
      'LanguageRequire',
     ],
    },

    {
     model: SubService,
     as: 'SubService',
     attributes: ['SubServiceID', 'SubServiceName', 'SubServiceNameDK'],
    },
   ],
   where: {
    ID: {
     [Sequelize.Op.in]: Sequelize.literal(`
                        (SELECT TOP 3 GID
                        FROM Quotes
                        WHERE Gigs.ID = Quotes.GID
                        GROUP BY GID
                        HAVING COUNT(*) > 1
                        ORDER BY COUNT(*) DESC)
                    `),
    },
   },
   limit: 5,
   subQuery: false, // To prevent Sequelize from wrapping the query in a subquery
  })

  gigs = gigs.map((gig) => {
   if (gig.user.ProfilePicture) {
    gig.user.ProfilePicture = `data:image/png;base64,${Buffer.from(
     gig.user.ProfilePicture,
     'binary'
    ).toString('base64')}`
   } else {
    gig.user.ProfilePicture = 'default'
   }
   return gig
  })

  return res.status(200).json(gigs)
 } catch (err) {
  console.error(err)
  return res.status(500).json({ message: err.message })
 }
}

module.exports = {
 getMyGigs,
 createGig,
 getGigsByServiceId,
 getGigsByUserId,
 searchGigs,
 removeGig,
 updateGig,
 getHighestOrderedGigs,
}
