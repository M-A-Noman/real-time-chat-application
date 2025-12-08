const express = require("express");
const { check } = require("express-validator");

const decorateHtmlResponse = require("../middlewares/common/decorateHtmlResponse");
const router = express.Router();
const avatarUpload = require("../middlewares/users/avatarUpload");
const {
	addUserValidators,
	addUserValidationHandler,
} = require("../middlewares/users/userValidators");

const {
	getUsers,
	addUser,
	removeUser,
} = require("../controller/usersController");

// users router

router.get("/", decorateHtmlResponse("Users"), getUsers);

// add user

router.post(
	"/",
	avatarUpload,
	addUserValidators,
	addUserValidationHandler,
	addUser
);
router.delete("/:id", removeUser);

module.exports = router;
