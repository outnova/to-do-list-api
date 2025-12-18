const { authJwt } = require("../middleware")
const controller = require("../controllers/task.controller")

module.exports = function(app) {
    app.use(function(req, res, next) {
        res.header(
            "Access-Control-Allow-Headers",
            "Origin, Content-Type, Accept"
        )
        next()
    })

    app.post("/api/todos", [authJwt.verifyToken], controller.createTodo)

    app.put("/api/todos/:id", [authJwt.verifyToken], controller.updateTodo)

    app.get("/api/todos", [authJwt.verifyToken], controller.getTodos)

    app.delete("/api/todos/:id", [authJwt.verifyToken], controller.deleteTodo)
}