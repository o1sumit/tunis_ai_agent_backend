const express = require('express')
const session = require('express-session')
const cors = require('cors')
const path = require('path')
const passport = require('passport')
const morgan = require('morgan')
const helmet = require('helmet')
const swaggerJsDoc = require('swagger-jsdoc')
const swaggerUi = require('swagger-ui-express')
const serverConfigs = require('./config/server.config.js')
const { LOG_FORMAT } = require('./config/logger.config.js')
const { stream } = require('./utils/logger.js')
const handleError = require('./middlewares/error-handler.middleware.js')
require('./config/jwt-strategy.js')

const app = express()

app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))

// Swagger configuration
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Tunis AI agent API',
      version: '1.0.0',
      description: 'API documentation for the Tunis AI agent'
    },
    servers: [
      {
        url:
          process.env.NODE_ENV === 'production'
            ? 'https://api.tunisaiagent.com'
            : `${process.env.BASE_URL}:${process.env.PORT}/api`,
        description:
          process.env.NODE_ENV === 'production'
            ? 'Production server'
            : 'Development server'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    },
    security: [
      {
        bearerAuth: []
      }
    ]
  },
  apis: ['./src/routes/*.routes.js']
}
const swaggerDocs = swaggerJsDoc(swaggerOptions)

app.use(
  session({
    secret: 'krn@24',
    saveUninitialized: true,
    resave: false,
    cookie: {
      secure: serverConfigs.NODE_ENV === 'production',
      httpOnly: true,
      sameSite: 'lax'
    }
  })
)
app.use(passport.initialize())
app.use(passport.session())

app.use(express.static(path.join(__dirname, 'public')))
app.use('/uploads', express.static(path.join(__dirname, '../uploads')))

// Middleware
app.use(morgan(LOG_FORMAT, { stream }))
app.use(
  helmet({
    contentSecurityPolicy: { directives: { upgradeInsecureRequests: null } }
  })
)
app.use(
  cors({
    origin: 'http://localhost:8080',
    credentials: true
  })  
)
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Create API router with /api prefix
const apiRouter = express.Router()
app.use('/api', apiRouter)

require('./routes/index.js')(apiRouter)

//Error-handler
app.use(handleError)

app.get('/swagger.json', (req, res) => {
  res.setHeader('Content-Type', 'application/json')
  res.send(swaggerDocs)
})

// API Documentation
app.use(
  '/api-docs',
  swaggerUi.serve,
  swaggerUi.setup(swaggerDocs, {
    swaggerOptions: {
      persistAuthorization: true
    }
  })
)

// Simple route for testing
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Tunis AI agent.' })
})

module.exports = app
