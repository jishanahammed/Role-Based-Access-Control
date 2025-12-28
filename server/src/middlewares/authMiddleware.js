const jwt = require("jsonwebtoken");
const verifyToken = (req, res, next) => {
    let token;
    let authHeader = req.headers.Authorization || req.headers.authorization;
    console.log("authHeader", authHeader);
    if (authHeader && authHeader.startsWith("Bearer")) {
        token = authHeader.split(" ")[1];
        if (!token) {
            return res
                .status(401)
                .json({ meassage: "No token authorization denied" })
        }

        try {
            const decode = jwt.verify(token, process.env.JWT_SECRET);
            req.user = decode;
            console.log("the decoded use :", req.user);
            next();
        } catch (error) {
            res.status(400)
                .json({ meassage: "Token is not vaild" })
        }

    } else {
        return res
            .status(401)
            .json({ meassage: "No token authorization denied" })
    }
}



module.exports = verifyToken;