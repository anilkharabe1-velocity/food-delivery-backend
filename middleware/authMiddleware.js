import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
  // "bearer <token>"
  const bearerToken = req.headers.authorization;
  console.log("bearerToken", bearerToken);

  if (!bearerToken || !bearerToken.startsWith("Bearer")) {
    return res.status(401).json({
      status: false,
      message: "Authorization token missing",
    });
  }

  const token = bearerToken.split(" ")[1];
  console.log(token);

  try {
    const decodedJson = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decodedJson;
    console.log("decodedJson", decodedJson);

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token",
      status: false,
    });
  }
};

export default authMiddleware;
