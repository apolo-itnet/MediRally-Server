const admin = require("firebase-admin");
const serviceAccount = require("../firebase-service-account.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const verifyJWT = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    console.log("No auth header");
    return res.status(401).send({ message: "Unauthorized - No auth header" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decodedUser = await admin.auth().verifyIdToken(token);
    console.log("Decoded User:", decodedUser);
    req.user = decodedUser;
    next();
  } catch (error) {
    // console.error("Invalid token", error);
    return res.status(401).send({ message: "Invalid token" });
  }
};

module.exports = verifyJWT;
