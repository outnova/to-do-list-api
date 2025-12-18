const db = require("../models")
const User = db.user

checkDuplicateUsernameOrEmail = async(req, res, next) => {
    try {
        let user = await User.findOne({
            where: {
                username: req.body.username
            }
        })

        if(user) {
            return res.status(400).send({
                message: "Failed! Username is already in use!"
            })
        }

        let email = await User.findOne({
            where: {
                email: req.body.email
            }
        })

        if(email) {
            return res.status(400).send({
                message: "Failed! Email is already in use!"
            })
        }

        next()
    } catch (error) {
        console.error("Error en checkDuplicateUsernameOrEmail:", error)
        return res.status(500).send({
            message: "Unable to validate Username!"
        })
    }
}

const verifySignUp = {
    checkDuplicateUsernameOrEmail
}

module.exports = verifySignUp