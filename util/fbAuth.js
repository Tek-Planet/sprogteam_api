const jwt = require('jsonwebtoken')

module.exports = (request, response, next) => {
 try {
  const bearerHeader = request.headers['authorization']
  const secret = request.headers['secret']
  if (typeof bearerHeader !== 'undefined') {
   const bearer = bearerHeader.split(' ')
   const bearerToken = bearer[1]

   // verify the token

   jwt.verify(bearerToken, secret, (err, decodedToken) => {
    if (err) {
     return response.status(403).json({ err })
    }
    // decode the token here for me

    response.locals = {
     ...response.locals,
     Id: decodedToken.user.Id,
     isInterpreter: decodedToken.user.interpreter,
     Email: decodedToken.user.Email,
    }
    next()
   })
  } else {
   return response.status(403).json({ error: 'Unauthorized' })
  }
 } catch (error) {
  console.log(error)
 }
}
