require('dotenv').config()

const express = require("express")
const cors = require("cors")
const cookieSession = require("cookie-session")

const { sequelize } = require('./models')

const app = express()

app.use(cors())

// parse requests of content-type - application/json
app.use(express.json())

// parse requests of content-type - application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: true }))

app.use(
    cookieSession({
        name: "app-session",
        //keys: ["COOKIE_SECRET"], // should use as secret environment variable
        keys:[process.env.COOKIE_SECRET],
        httpOnly: true,
        sameSite: 'lax'
    })
)

require('./routes/auth.routes')(app)
require('./routes/user.routes')(app)
require('./routes/task.routes')(app)

app.get("/", (req, res) => {
    res.json({ message: "Hello World"})
})

/*
const PORT = process.env.PORT || 8080
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}.`)
})
    */

const PORT = process.env.PORT || 8080

async function startServer() {
  try {
    // 1. Autenticar (probar la conexión)
    await sequelize.authenticate()
    console.log('✅ Connection to the DB established successfully.')

    // 2. Sincronizar (crear/actualizar tablas)
    // { force: false } previene que se borren y se vuelvan a crear las tablas. ¡Cuidado con { force: true }!
    await sequelize.sync({ force: false }) 
    console.log('✅ Synchronized DB (tables created if they did not exist).')
    
    // 3. Iniciar el servidor Express
    app.listen(PORT, () => {
      console.log(`🚀 Express server listening on port ${PORT}`)
    });

  } catch (error) {
    console.error('❌ Error starting the server or connecting to the DB:', error)
  }
}

startServer()