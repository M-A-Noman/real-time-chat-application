const { check, validationResult } = require("express-validator");
const createError = require("http-errors");
const path = require("path");
const { unlink } = require("fs");

const User = require("../../model/People");

const addUserValidators = [
	check("name")
		.isLength({ min: 1 })
		.withMessage("Name is required")
		.isAlpha("en-US", { ignore: " -" })
		.withMessage("Name must contain only letters")
		.trim(),

	check("email")
		.isEmail()
		.withMessage("Invalid email address")
		.trim()
		.custom(async (value) => {
			try {
				const user = await User.findOne({ email: value });
				if (user) {
					throw createError("Email already in use!");
				}
			} catch (err) {
				throw createError(err.message);
			}
		}),
	check("mobile")
		.isMobilePhone("bn-BD", {
			strictMode: true,
		})
		.withMessage("Mobile number must be a valid Bangladeshi number")
		.custom(async (value) => {
			try {
				const user = await User.findOne({ mobile: value });
				if (user) {
					throw createError("Mobile number already in use!");
				}
			} catch (err) {
				throw createError(err.message);
			}
		}),

	check("password")
		.isStrongPassword()
		.withMessage(
			"Password must be at least 8 characters long and include at least 1 uppercase letter, 1 lowercase letter, 1 number, and 1 symbol."
		),
];
const addUserValidationHandler = function (req, res, next) {
	const errors = validationResult(req);
	const mappedErrors = errors.mapped();

	if (Object.keys(mappedErrors).length === 0) {
		next();
	} else {
		if (req.files && req.files.length > 0) {
			const { filename } = req.files[0];
			unlink(
				path.join(
					__dirname,
					`/../../public/uploads/avatars/${filename}`
				),
				(err) => {
					if (err) console.log(err);
				}
			);
		}
		res.status(400).json({
			errors: mappedErrors,
		});
	}
};

module.exports = { addUserValidators, addUserValidationHandler };
