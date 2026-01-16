// backend/middleware/authMiddleware.js
const jwt = require("jsonwebtoken");

exports.authMiddleware = (req, res, next) => {
  const token = req.cookies.token;
  
  if (!token) {
    return res.status(401).json({ authenticated: false });
  }

  try {
    const decoded = jwt.verify(token, "SECRET_KEY");
    req.user = decoded;
    next();

  } catch (err) {
    return res.status(401).json({ authenticated: false });
  }
};



    

// exports.redirectIfLoggedIn = (req, res, next) => {
//   const token = req.cookies.token;

//   // No token → user not logged in → allow page
//   if (!token) {
//     return next();
//   }

//   try {
//     // Token valid → user already logged in
//     jwt.verify(token, "SECRET_KEY");
//     return res.redirect("/products");
//   } catch {
//     // Invalid/expired token → treat as logged out
//     return next();
//   }
// };