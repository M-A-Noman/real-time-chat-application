const express = require("express");
const { getUsers } = require("../controller/usersController");
const decorateHtmlResponse = require("../middlewares/common/decorateHtmlResponse");
const router = express.Router();

// users router

router.get("/", decorateHtmlResponse("Users"), getUsers);

module.exports = router;
