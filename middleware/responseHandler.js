const responseHandler = (req, res, next) => {
  res.success = (data, { status = 200, message } = {}) => {
    res.status(status).json({
      success: true,
      message,
      data,
    });
  };
  next();
};

export default responseHandler;
