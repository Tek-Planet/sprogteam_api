var config = require('../dbconfig')
const sql = require('mssql')
const table_name = 'Languages'

// fetch single request
async function getLanguages() {
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`SELECT  LanguagesID AS value, 
    LanguagesName AS label
    FROM ${table_name}`)

  return query.recordsets[0]
 } catch (error) {
  // console.log(error);
  throw new Error('connectivity error')
 }
}

async function getInterpreterLanguage(userId, email) {
 try {
  let pool = await sql.connect(config)
  let query = await pool.request()
   .query(`SELECT UserLanguage.LanguageName AS value, Languages.LanguagesName AS label, PoliceApprove, UserLanguageId  FROM UserLanguage
          LEFT JOIN Languages ON UserLanguage.LanguageName = Languages.LanguagesID
          WHERE UserLanguage.InterpreterId = '${userId}' OR UserLanguage.InterpreterId = '${email}'`)

  return query.recordsets[0]
 } catch (error) {
  throw new Error('connectivity error')
 }
}

async function addLanguage(data) {
 try {
  let pool = await sql.connect(config)
  // Get user data
  let query = await pool.request().query(`SELECT * FROM UserLanguage
       WHERE InterpreterId  = '${data.InterpretorName}' AND LanguageName = ${data.LanguageName}
      `)
  let msg
  // check if user has friends.

  if (query.recordsets[0].length > 0) {
   msg = 'already exist'
  } else {
   let query2 = await pool.request().query(`INSERT INTO UserLanguage
      (LanguageName, InterpreterId, LevelName, WrittenTranslate, KandidatEksame, PoliceApprove,
        PoliceNumber, Translator, Mastering)
       VALUES  ( ${data.LanguageName}, '${data.InterpretorName}',
             '${data.LevelName}', 0, 1, ${data.PoliceApprove}, '${data.PoliceNumber}', 0, '${data.Mastery}' ) `)

   // console.log("qury", query2);
   if (query2.rowsAffected[0] === 1) msg = 'success'
   else msg = 'error'
  }

  return {
   msg: msg,
  }
 } catch (error) {
  console.log(error)
  throw new Error('connectivity error')
 }
}

async function delLanguage(InterpretorName, UserLanguageId) {
 try {
  let pool = await sql.connect(config)
  // Get user data

  // we delete
  let query = await pool.request().query(`DELETE FROM  UserLanguage
      WHERE  UserLanguageId = ${UserLanguageId}
              `)
  if (query.rowsAffected[0] === 0) msg = 'no match found'
  else msg = 'success'

  return {
   code: 201,
   msg: msg,
  }
 } catch (error) {
  console.log(error)
  throw new Error('connectivity error')
 }
}

module.exports = {
 getLanguages: getLanguages,
 addLanguage: addLanguage,
 delLanguage: delLanguage,
 getInterpreterLanguage,
}
