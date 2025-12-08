const bcrypt = require("bcrypt");
const User = require("../model/People");
const path = require("path");
const { unlink } = require("fs");

async function getUsers(req, res, next) {
	try {
		const users = await User.find();
		res.render("users", {
			users,
		});
	} catch (err) {
		next(err);
	}
}

async function addUser(req, res, next) {
	let newUser = req.body;

	const hashedPassword = await bcrypt.hash(req.body.password, 10);
	if (req.files && req.files.length > 0) {
		newUser = new User({
			...req.body,
			avatar: req.files[0].filename,
			password: hashedPassword,
		});
	} else {
		newUser = new User({
			...req.body,
			password: hashedPassword,
		});
	}
	try {
		const result = await newUser.save();
		res.status(200).json({
			message: "User was added successfully",
		});
	} catch (err) {
		res.status(400).json({
			error: {
				common: {
					msg: "Unknown error occurred while adding user",
				},
			},
		});
	}
}

async function removeUser(req, res, next) {
	const userId = req.params.id;
	try {
		const user = await User.findByIdAndDelete({ _id: userId });
		if (user.avatar) {
			unlink(
				path.join(
					__dirname,
					`/../public/uploads/avatars/${user.avatar}`
				),
				(err) => {
					if (err) console.log(err);
				}
			);
		}
		res.status(200).json({
			message: "User deleted successfully",
		});
	} catch (err) {
		res.status(500).json({
			error: {
				common: {
					msg: "Could not delete the user!",
				},
			},
		});
	}
}

module.exports = {
	getUsers,
	addUser,
	removeUser,
};
