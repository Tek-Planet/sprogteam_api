const dotenv = require('dotenv');

dotenv.config();

const {
    DBUSER,
    PASSWORD,
    SERVER,
    DBPORT,
    DATABASE
} = process.env;

const config = {
    user :DBUSER,
    password :PASSWORD,
    server:SERVER,
    port:parseInt(DBPORT),
    database:DATABASE,
    options:{
        trustServerCertificate: true,
        trustedconnection: true,
        enableArithAbort : true, 
        // instancename :'mssql12.unoeuro.com'
    },
    
}



module.exports = config; 