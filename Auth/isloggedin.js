const jwt = require('jsonwebtoken');

function isloggedin(req, res, next) {
   const token = req.cookies.jwt;

   if (!token) {
      return next();
   }
   
   try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'HEllODEVELOPER');
      userId = decoded.userId; 
      return res.status(200).redirect('/url');
   } catch (err) {
      res.clearCookie('jwt');
      return next();
   }
}

module.exports = isloggedin;
