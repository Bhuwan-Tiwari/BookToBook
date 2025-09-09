const User = require("../models/User");
const JWT = require("jsonwebtoken");

const signup = async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Email and password are required" });
    }
    const user = await User.create(req.body);
    return res.status(201).json({ id: user._id, email: user.email, message: "User registered successfully" });
  } catch (error) {
    console.log("error while signup ", error);
    return res
      .status(500)
      .json({ success: false, message: "Internal Server Error" });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Email and password are required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials" });
    }

    const isValid = user.comparePassword(password);
    if (!isValid) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials" });
    }

    const token = user.genJWT();
    return res.status(200).json({ token, id: user._id, email: user.email });

  } catch (error) {
    console.log("error while login ", error);
    return res
      .status(500)
      .json({ success: false, message: "Internal Server Error" });
  }
};

module.exports = { signup, login };

const validate = async (req, res) => {
  try {
    const authHeader = req.headers["authorization"] || req.headers["Authorization"];
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ valid: false, message: "Missing or invalid Authorization header" });
    }

    const token = authHeader.split(" ")[1];
    try {
      const payload = JWT.verify(token, "BOOKBOOK");
      return res.status(200).json({ valid: true, id: payload.id, email: payload.email });
    } catch (err) {
      return res.status(401).json({ valid: false, message: "Invalid or expired token" });
    }
  } catch (error) {
    console.log("error while validate ", error);
    return res.status(500).json({ valid: false, message: "Internal Server Error" });
  }
};

module.exports.validate = validate;