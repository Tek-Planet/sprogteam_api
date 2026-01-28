var config = require('../dbconfig')
const sql = require('mssql')
const table_name = 'Languages'

// fetch single request
async function getSkills() {
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`SELECT  SkillsId AS value, 
    SkillsName AS label
    FROM SkillsModel`)
  let msg
  if (query.recordsets[0].length > 0) msg = 'success'
  else msg = 'no record found'
  return {
   code: 200,
   msg,
   result: query.recordsets[0],
  }
 } catch (error) {
  // console.log(error);
  return {
   code: 404,
   msg: 'failed',
  }
 }
}

// get skill for interpreter
async function getInterpreterSkills(userId, email) {
 try {
  let pool = await sql.connect(config)
  let query = await pool.request()
   .query(`SELECT SkillsModel.SkillsId AS value, SkillsModel.SkillsName AS label FROM EmployeeSkills
       LEFT JOIN SkillsModel ON EmployeeSkills.SkillsId = SkillsModel.SkillsId
       WHERE EmployeeSkills.InterpreterId = '${userId}' OR EmployeeSkills.InterpreterId = '${email}'`)

  return query.recordsets[0]
 } catch (error) {
  return {
   code: 300,
   msg: 'failed',
  }
 }
}

async function addSkill(data) {
 try {
  let pool = await sql.connect(config)
  // Get user data
  let query = await pool.request().query(`SELECT * FROM EmployeeSkills
       WHERE InterpreterId  = '${data.InterpreterId}' AND SkillsId = ${data.SkillsId}
      `)
  let msg
  // check if user has friends.

  if (query.recordsets[0].length > 0) {
   msg = 'already exist'
  } else {
   let query2 = await pool.request().query(`INSERT INTO EmployeeSkills
      (SkillsId, InterpreterId)
       VALUES  ( ${data.SkillsId}, '${data.InterpreterId}' ) `)

   // console.log("qury", query2);
   if (query2.rowsAffected[0] === 1) msg = 'success'
   else msg = 'error'
  }

  return {
   code: 201,
   msg: msg,
  }
 } catch (error) {
  console.log(error)
  return {
   code: 404,
   msg: 'failed',
  }
 }
}

async function delSkill(InterpreterId, SkillsId) {
 try {
  let pool = await sql.connect(config)
  // Get user data

  // we delete
  let query = await pool.request().query(`DELETE FROM  EmployeeSkills
      WHERE InterpreterId  = '${InterpreterId}' AND SkillsId = ${SkillsId}
              `)
  if (query.rowsAffected[0] === 0) msg = 'no match found'
  else msg = 'success'

  return {
   code: 201,
   msg: msg,
  }
 } catch (error) {
  console.log(error)
  return {
   code: 404,
   msg: 'failed',
   error,
  }
 }
}

module.exports = {
 getSkills: getSkills,
 addSkill: addSkill,
 delSkill: delSkill,
 getInterpreterSkills,
}
