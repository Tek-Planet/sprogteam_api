var config = require('../dbconfig')
const sql = require('mssql')
const table_name_inbox = 'ChatChannel'
const table_chat = 'Chat'
const fs = require('fs')
const AWS = require('aws-sdk')

const dotenv = require('dotenv')
dotenv.config()

const {
 CONTABO_URL_ENDPOINT,
 CONTABO_ACCESS_KEY,
 CONTABO_SECRET_KEY,
 CONTABO_BUCKET_NAME,
 CONTABO_TENANTID,
} = process.env

const { v4: uuidv4 } = require('uuid')

const { BlockBlobClient } = require('@azure/storage-blob'),
 containerName = 'writtentask'
// writtentask chatfiles
const getBlobName = (originalName) => {
 const identifier = Math.random().toString().replace(/0\./, '') // remove "0." from start of string
 var name = originalName.replace(/ /g, '-')
 return `${identifier}-${name}`
}

// fetch single request lastmsg:
async function getChats(iD) {
 let chats = []
 list = []
 try {
  let pool = await sql.connect(config)
  // Get user Inbox
  let query = await pool.request().query(`SELECT TOP 50  CC.Id, CC.Message, 
    CC.SentTime, CC.files AS media, CC.reads AS status, CC.isOffer,
    CC.SenderId, ANU.FirstName 
    FROM ${table_chat} CC
    LEFT JOIN AspNetUsers ANU
    ON CC.SenderId = ANU.Id
    WHERE ChannelId  = '${iD}'      
    ORDER BY SentTime DESC
    
      `)
  let msg
  // check if user has friends.
  list = query.recordsets[0]

  if (list.length > 0) {
   msg = 'success'
   for (let item of list) {
    chats.push({
     Id: item.Id,
     SentTime: item.SentTime, //new Date(item.SentTime).getTime(),
     media:
      item.media === null
       ? null
       : item.media.toLowerCase().includes('txt') ||
         item.media.toLowerCase().includes('doc') ||
         item.media.toLowerCase().includes('pdf')
       ? 'doc'
       : 'image',
     image: item.media,
     status: item.status,
     Message: item.Message,
     SenderId: item.SenderId,
     isOffer: item.isOffer,
    })
   }
   // loop through the user table and get the record of the users in the inbox
  } else msg = 'no record found'
  // retun the inbox
  return chats.reverse()
 } catch (error) {
  console.log(error)
  return {
   code: 404,
   msg: 'failed',
   chats,
  }
 }
}

// add a new chat to db
async function addChats(chat) {
 try {
  let pool = await sql.connect(config)
  let msg
  // check if user has friends.

  let query2 = await pool.request().query(`
      
    DECLARE @Text AS VARCHAR(100)
    SET @Text = '${chat.image}'  
    IF @Text = 'null'
      INSERT INTO ${table_chat}
      (SenderId, Message, SentTime, files, ChannelId, Id, reads, isOffer )
      VALUES  ('${chat.SenderId}', '${chat.Message}', CAST(N'${chat.SentTime}' AS DateTime2),
      NULL,  '${chat.ChannelId}',  '${chat.Id}', 0, ${chat.isOffer} ) 
    
    ELSE
      INSERT INTO ${table_chat}
      (SenderId, Message, SentTime, files, ChannelId, Id, reads, isOffer )
      VALUES  ('${chat.SenderId}', NULL, CAST(N'${chat.SentTime}' AS DateTime2),
      @Text,  '${chat.ChannelId}',  '${chat.Id}', 0, ${chat.isOffer} ) 
    `)

  if (query2.rowsAffected[0] === 1) msg = 'success'
  else msg = 'error'

  return msg
 } catch (error) {
  console.log(error)
  return {
   code: 300,
   msg: 'failed',
  }
 }
}

// add contact to inbox
async function addInbox(inbox) {
 try {
  let pool = await sql.connect(config)
  // Get user Inbox
  let query = await pool.request().query(`SELECT * FROM ${table_name_inbox}
       WHERE ChatUserOne  = '${inbox.ChatUserOne}' AND ChatUserTwo = '${inbox.ChatUserTwo}'
       OR
       ChatUserOne  = '${inbox.ChatUserTwo}' AND ChatUserTwo = '${inbox.ChatUserOne}'

      `)
  let msg
  let inboxId = null
  // check if user has friends.

  if (query.recordsets[0].length > 0) {
   msg = 'already exist'
   inboxId = query.recordsets[0][0].Id
  } else {
   let query2 = await pool.request().query(`INSERT INTO ${table_name_inbox}
    (ChatUserOne, ChatUserTwo, Id, UserOneClearedHistory, UserTwoClearedHistory,
    UserOneDeletedChat, UserTwoDeletedChat  )

    VALUES  ('${inbox.ChatUserOne}', '${inbox.ChatUserTwo}', '${inbox.Id}', 0, 0, 0, 0  ) `)

   // console.log("qury", query2);
   if (query2.rowsAffected[0] === 1) msg = 'success'
   else msg = 'error'
   // return received inboxId
   inboxId = inbox.Id
  }

  return {
   code: 201,
   msg: msg,
   inboxId,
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
// inbox list
async function getInbox(userId) {
 let result = []
 try {
  let pool = await sql.connect(config)
  // Get user Inbox
  let query = await pool.request().query(`SELECT * FROM ${table_name_inbox}
       WHERE ChatUserOne  = '${userId}' 

       OR

       ChatUserTwo  = '${userId}' 
      
       ORDER BY Id DESC
      `)
  let msg
  // check if user has friends.
  let rst = query.recordsets[0]

  // console.log('Inbox length ',rst)

  if (rst.length > 0) {
   msg = 'success'
   // loop through the user table and get the record of the users in the inbox
   for (let i = 0; i < rst.length; i++) {
    let query2
    if (rst[i].ChatUserOne === userId) {
     query2 = await pool.request().query(`SELECT  ProfilePicture, 
          Email, FirstName, Id, LastName, Online
          FROM AspNetUsers
        WHERE Id  = '${rst[i].ChatUserTwo}'`)
    } else {
     query2 = await pool.request().query(`SELECT  ProfilePicture, 
          Email, FirstName, Id, LastName, Online
          FROM AspNetUsers 
          WHERE Id  = '${rst[i].ChatUserOne}'`)
    }
    // if a match is found for the current loop item then add it to list
    if (query2.recordset.length > 0) {
     info = query2.recordset[0]

     if (info.ProfilePicture !== null) {
      info.ProfilePicture = Buffer.from(info.ProfilePicture, 'binary').toString(
       'base64'
      )
      info.ProfilePicture = `data:image/png;base64,${info.ProfilePicture}`
     } else {
      info.ProfilePicture = 'default'
     }

     // get last read message

     let queryLastMsg = await pool.request()
      .query(`SELECT TOP (1) CC.SenderId, CC.Id AS _id, CC.Message AS text, 
            CC.SentTime AS createdAt, CC.files AS media, CC.reads AS status, CC.isOffer
            FROM ${table_chat} CC
            WHERE ChannelId  = '${rst[i].Id}'       
            ORDER BY SentTime DESC
              `)

     // check if user has friends.
     lastMsg =
      queryLastMsg.recordsets[0].length > 0
       ? queryLastMsg.recordsets[0][0]
       : null

     if (lastMsg !== null) {
      info.lastMsg = lastMsg
      info.InboxId = rst[i].Id
      result.push(info)
     }
    }
   }
   result.sort(
    (a, b) => new Date(b.lastMsg.createdAt) - new Date(a.lastMsg.createdAt)
   )
  } else msg = 'no record found'
  // retun the inbox
  return result
 } catch (error) {
  console.log(error)
  return {
   code: 404,
   msg: 'failed',
  }
 }
}

async function getInboxId(userId, otherId) {
 try {
  let pool = await sql.connect(config)
  // Get user Inbox
  let query = await pool.request().query(`
        SELECT Id FROM ${table_name_inbox} WHERE 
        ChatUserOne  = '${userId}' AND ChatUserTwo  = '${otherId}'
        OR  ChatUserOne  = '${otherId}' AND ChatUserTwo  = '${userId}' `)

  let data = query?.recordsets[0][0] ? query?.recordsets[0][0].Id : undefined

  if (!data) {
   data = uuidv4()
   let query2 = await pool.request().query(`INSERT INTO ${table_name_inbox}
    (ChatUserOne, ChatUserTwo, Id, UserOneClearedHistory, UserTwoClearedHistory,
    UserOneDeletedChat, UserTwoDeletedChat  )
    VALUES  ('${userId}', '${otherId}', '${data}', 0, 0, 0, 0  ) `)
  }

  return data
 } catch (error) {
  console.log(error)
  return {
   code: 404,
   msg: 'failed',
  }
 }
}

async function setLastMsg(message) {
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`UPDATE  ${table_name_inbox}  SET 
      status =  'pending',
      lastmsg =  '${message.msg}',
      who =  '${message.who}',
      createdAt = CAST(N'${message.createdAt}' AS DateTime)
      WHERE 
      inboxId = '${message.inboxId}'
      `)
  let msg
  if (query.rowsAffected[0] === 1) msg = 'success'
  else msg = 'error'
  return {
   code: 201,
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

async function setAsRead(message) {
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`UPDATE  ${table_chat}  SET 
      reads =  1
      WHERE 
      ChannelId = '${message.ChannelId}' AND SenderId != '${message.SenderId}' AND reads =  0
      `)
  let msg
  if (query.rowsAffected[0] > 0) msg = 'success'
  else msg = 'all messages have been read'
  return {
   code: 201,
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

async function deleteAll() {
 try {
  let pool = await sql.connect(config)
  let query = await pool.request().query(`DELETE  FROM  ${table_name_inbox}  
      WHERE inboxId = 'c5cdb694-7977-416b-af28-1e03b15daf0f'
      `)
  let msg
  if (query.rowsAffected[0] === 0) msg = 'no match found'
  else msg = 'Deleted'
  return {
   code: 200,
   msg,
  }
 } catch (err) {
  console.log(err)
  return {
   code: 404,
   msg: 'Unable to delete',
  }
 }
}

async function upload(file) {
 try {
  const buffer = Buffer.from(file.uri, 'base64')

  const s3 = new AWS.S3({
   endpoint: CONTABO_URL_ENDPOINT, // e.g. https://eu2.contabostorage.com/bucketname
   accessKeyId: CONTABO_ACCESS_KEY,
   secretAccessKey: CONTABO_SECRET_KEY,
   s3BucketEndpoint: true,
  })

  const data = await s3
   .upload({
    Body: buffer,
    Bucket: CONTABO_BUCKET_NAME,
    Key: file.name,
   })
   .promise()

  console.log(data)

  return {
   code: 200,
   msg: 'Upload successful',
   url: `https://usc1.contabostorage.com/${CONTABO_TENANTID}:${CONTABO_BUCKET_NAME}/${file.name}`,
   // url: `https://sprogteamdev.blob.core.windows.net/${containerName}/${blobName}`,
   name: file.name,
  }
 } catch (error) {
  console.error('Error uploading image:', error)
  return {
   code: 400,
   msg: 'Error uploading image',
   error: error.message,
  }
 }
}

module.exports = {
 setAsRead: setAsRead,
 addInbox: addInbox,
 getInbox: getInbox,
 deleteAll: deleteAll,
 setLastMsg: setLastMsg,
 getChats: getChats,
 addChats: addChats,
 upload: upload,
 getInboxId,
}
