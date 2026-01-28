var config = require("../dbconfig");
const sql = require("mssql");
const table_name = "Languages";

// fetch single request
async function getTasks() {
  try {
    let pool = await sql.connect(config);
    let query = await pool.request().query(`SELECT  SkillsId AS value, 
    SkillsName AS label
    FROM SkillsModel`);
    let msg;
    if (query.recordsets[0].length > 0) msg = "success";
    else msg = "no record found";
    return {
      code: 200,
      msg,
      result: query.recordsets[0],
    };
  } catch (error) {
    // console.log(error);
    return {
      code: 404,
      msg: "failed",
      error
    };
  }
}

async function addTask(data) {
  try {
    let pool = await sql.connect(config);
  
 //   // check if user has friends.
      let query2 = await pool.request().query(`INSERT INTO Usertask
      (TaskId, InterpreterId)
       VALUES  ( ${data.TaskId}, '${data.InterpreterId}' ) `);
      // console.log("qury", query2);
      if (query2.rowsAffected[0] === 1) msg = 'success';
      else msg = 'error';
 
    return {
      code: 201,
      msg: msg,
    };
  } catch (error) {
    console.log(error);
    return {
      code: 404,
      msg: error,
    };
  }
}



module.exports = {
  addTask: addTask
};
