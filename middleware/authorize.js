const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.user?.role)) {
      return res.status(401).json({
        success: false,
        message: "You are not allowd to perform this operation",
      });
    }
    next();
  };
};

export default authorize;
