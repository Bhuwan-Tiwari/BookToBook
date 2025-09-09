const express = require("express");
const router = express.Router();
const { signup, login, validate } = require("../controllers/authController");
const { createBook, getBooks } = require("../controllers/bookController");
const auth = require("../middleware/auth");



router.post("/auth/signup", signup);
router.post("/auth/login", login);
router.get("/auth/validate", validate);

router.post("/books", auth, createBook);
router.get("/books", auth, getBooks);

module.exports = router;