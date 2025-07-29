const admin = require("firebase-admin");

const decodedKey = Buffer.from(process.env.FIREBASE_PRIVATE_KEY, "base64").toString("utf-8");
const serviceAccount = JSON.parse(decodedKey);


admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const verifyJWT = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).send({ message: "Unauthorized - No auth header" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decodedUser = await admin.auth().verifyIdToken(token);
    req.user = decodedUser;
    next();
  } catch (error) {
    // console.error("Invalid token", error);
    return res.status(401).send({ message: "Invalid token" });
  }
};

module.exports = verifyJWT;
