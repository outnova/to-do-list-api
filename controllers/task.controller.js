const db = require("../models")
const config = require("../config/auth.config")
const Task = db.task

exports.createTodo = async(req, res) => {
    try {
        const userId = req.userId

        if(!userId) {
            return res.status(401).send({ message: "User not authenticated." })
        }

        const task = await Task.create({
            title: req.body.title,
            description: req.body.description,
            userId: userId
        })

        if(task) {
            res.status(201).send({
                id: task.id,
                title: task.title,
                description: task.description
            })
        }
    }
    catch(error) {
        return res.status(500).send({ message: error.message })
    }
}

exports.updateTodo = async(req, res) => {
    try {
        const taskId = req.params.id
        
        const task = await Task.findOne({
            where: {
                id: taskId
            }
        })

        if(!task) {
            return res.status(404).send({
                message: `Cannot find task with id=${taskId}`
            })
        }  

        const userId = req.userId

        if(task.userId !== userId) {
            return res.status(403).send({
                message: "Forbidden"
            })
        }

        if(!req.body.title) {
            return res.status(400).send({
                message: "Content for update cannot be empty!"
            })
        }

        task.title = req.body.title

        if (req.body.description !== undefined) {
            task.description = req.body.description
        }

        /*
        const updateData = {}
        if (req.body.title) updateData.title = req.body.title
        if (req.body.description) updateData.description = req.body.description
        */

        /*
        const result = await Task.update(updateData, {
            where: { id: taskId }
        })
        */

        await task.save()

        res.status(200).send({
            id: taskId,
            title: task.title,
            description: task.description
        })    
    } catch(error) {
        res.status(500).send({ message: error.message })
    }
}

exports.deleteTodo = async(req, res) => {
    try {
        /*
        const taskId = req.params.id
        const userId = req.userId

        const deletedCount = await db.task.destroy({
            where: {
                id: taskId,
                userId: userId
            }
        })

        if(deletedCount == 0) {
            return res.status(404).send({
                message: "Task not found or access denied"
            })
        }
        */

        const taskId = req.params.id
        
        const task = await Task.findOne({
            where: {
                id: taskId
            }
        })

        if(!task) {
            return res.status(404).send({
                message: `Cannot find task with id=${taskId}`
            })
        }  

        const userId = req.userId

        if(task.userId !== userId) {
            return res.status(403).send({
                message: "Forbidden"
            })
        }

        await task.destroy()

        res.status(204).send()
    }
    catch(error) {
        res.status(500).send({ message: error.message })
    }
}

exports.getTodos = async(req, res) => {
    try {
        const userId = req.userId

        if(!userId) {
            return res.status(401).send({ message: "User not authenticated." })
        }

        const page = parseInt(req.query.page || 1)
        const limit = parseInt(req.query.limit || 10)

        const offset = (page - 1) * limit

        const result = await Task.findAndCountAll({
            where: { userId: userId },
            limit: limit,
            offset: offset,
            order: [['createdAt', 'ASC']],
            attributes: ['id', 'title', 'description']
        })

        res.status(200).send({
            data: result.rows,
            page: page,
            limit: limit,
            total: result.count
        })
    } catch(error) {
        res.status(500).send({ message: error.message })  
    }
}         