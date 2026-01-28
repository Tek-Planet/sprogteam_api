const dotenv = require('dotenv')
dotenv.config()
getStream = require('into-stream')
const { BlockBlobClient } = require('@azure/storage-blob'),
 containerName = 'writtentask'
// writtentask
const getBlobName = (originalName) => {
 const identifier = Math.random().toString().replace(/0\./, '') // remove "0." from start of string
 var name = originalName.replace(/ /g, '%')
 return `${identifier}-${name}`
}

async function upload(file) {
 const blobName = file.originalname //getBlobName(file.originalname),
 ;(blobService = new BlockBlobClient(
  process.env.AZURE_STORAGE_CONNECTION_STRING,
  containerName,
  blobName
 )),
  (stream = getStream(file.buffer)),
  (streamLength = file.buffer.length)

 try {
  await blobService.uploadStream(stream, streamLength)
  return {
   code: 200,
   msg: 'image uploaded successfuly',
   url: `https://sprogteamdev.blob.core.windows.net/${containerName}/${blobName}`,
   name: blobName,
  }
 } catch (error) {
  console.log(error)
  return {
   code: 400,
   msg: 'error uploading image',
  }
 }
}

module.exports = {
 upload: upload,
}
