const dotenv = require('dotenv')
dotenv.config({ quiet: true })
const app = require('./src/app.js')
const fs = require('fs')
const { sequelize } = require('./src/models')
const { logger } = require('./src/utils/logger.js')
const serverConfigs = require('./src/config/server.config')
const { runAllSeeds } = require('./src/seeds/index.js')

// Set port and start server
const PORT = serverConfigs.PORT
const BASE_URL = serverConfigs.BASE_URL

const isSecure = serverConfigs.IS_SECURE

if (isSecure) {
  var options = {
    key: fs.readFileSync(`${serverConfigs.SSL_CERT_BASE_PATH}/privkey.pem`),
    cert: fs.readFileSync(`${serverConfigs.SSL_CERT_BASE_PATH}/cert.pem`),
    ca: [
      fs.readFileSync(`${serverConfigs.SSL_CERT_BASE_PATH}/cert.pem`),
      fs.readFileSync(`${serverConfigs.SSL_CERT_BASE_PATH}/fullchain.pem`)
    ]
  }
  var https = require('https').Server(options, app)

  https.listen(PORT, async () => {
    logger.info(`listening at ${BASE_URL}:${PORT}`)
    sequelize
      .sync({ alter: true })
      .then(async () => {
        logger.info('Database synced successsfully!')
        await runAllSeeds()
      })
      .catch((err) => {
        logger.error(err)
      })
  })
} else {
  var http = require('http').Server(app)

  http.listen(PORT, async () => {
    logger.info(`listening at ${BASE_URL}:${PORT}`)
    sequelize
      .sync({ alter: true })
      .then(async () => {
        logger.info('Database synced successsfully!')
        await runAllSeeds()
      })
      .catch((err) => {
        logger.error(err)
      })
  })
}
