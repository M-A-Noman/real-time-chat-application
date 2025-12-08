const uploader = require("../../utilities/singleUploader");

function avatarUpload(req, res, next) {
	const upload = uploader(
		"avatars",
		["image/jpg", "image/jpeg", "image/png"],
		2 * 1024 * 1024,
		"Only .jpg, .jpeg, and .png files under 2MB are allowed for avatar uploads."
	);

	upload.any()(req, res, (err) => {
		if (err) {
			res.status(400).json({
				error: {
					avatar: {
						msg: err.message,
					},
				},
			});
		} else {
			next();
		}
	});
}

module.exports = avatarUpload;
