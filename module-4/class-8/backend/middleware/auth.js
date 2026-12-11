const AdminAuthMiddleware = (req, res, next) => {
const token = 'admin-1234'; // this is a hardcoded token for demonstration purposes
if (token !== 'admin-123') {
return res.status(401).json({ message: 'Unauthorized Access' });
}
next(); // the token is fine: go on to the route
};


const UserAuthMiddleware = (req, res, next) => {
const token = req.headers['x-token'];
if (token !== 'user-123' && token !== 'admin-123') {
return res.status(401).json({ message: 'Please log in first' });
}
next();
};


module.exports = { AdminAuthMiddleware, UserAuthMiddleware };