
const { sendErrorResponse, sendResponse } = require("../utils/response");

exports.getUser = (req, res, next) => {
    try {
        const user = req.params.id;

        if (user > 10) {
            let err = new Error("User not found");
            err.statusCode = 404;
            throw err;
        }

        return sendResponse(res, user, 200);

    } catch (error) {
        return sendErrorResponse(res, error);
    }
};

exports.createUser = (req, res, next) => {
    try {
        const { name, email } = req.body;

        if (!name || !email) {
            let err = new Error("Name and Email are required");
            err.statusCode = 400;
            throw err;
        }

        const user = { name, email };

        return sendResponse(res, user, 201);

    } catch (error) {
        return sendErrorResponse(res, error);
    }
};
