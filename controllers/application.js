var config = require('../dbconfig');
const sql = require('mssql');
const tbl_name = 'ResponseModel';

// add a booking request 
async function apply(order) {
  //    note date created will be added if the system does not auto addd it

  try {
    let pool = await sql.connect(config);
    let query = await pool.request().query(`INSERT INTO ${tbl_name}
                  (TranslatorId, BookingID, Comment)
                  VALUES ('${order.TranslatorId}',  ${order.BookingID},   ${order.Comment})`);

    let msg;
    if (query.rowsAffected[0] === 1) msg = 'success';
    else msg = 'error';
    return {
      code: 201,
      msg: msg,
    };
  } catch (error) {  
    return {
      code: 404,
      msg: 'failed',
      error
    };
  }
}

async function getMyApplications(userId) {
  try {
    let pool = await sql.connect(config);
    let query = await pool.request()
      .query(`SELECT *
      from ${tbl_name} 
      WHERE TranslatorId = '${userId}' 
      ORDER BY BookingID DESC `);

    let msg;
    if (query.recordsets[0].length > 0) msg = 'success';
    else msg = 'no record found';
    return {
      code: 200,
      msg,
      result: query.recordsets[0],
    };
  } catch (error) {
   
    return {
      code: 404,
      msg: 'failed',
      error
    };
  }
}

module.exports = {
  apply:apply,
  getMyApplications:getMyApplications
};



