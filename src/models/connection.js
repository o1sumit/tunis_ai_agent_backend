const process = require('process')
const tls = require('tls')
const { Sequelize } = require('sequelize')
const config = require('../config/db.config.js')
const { logger } = require('../utils/logger.js')

const sequelize = new Sequelize(
  config.DB_NAME,
  config.DB_USERNAME,
  config.DB_PASSWORD,
  {
    host: config.DB_HOST,
    port: config.DB_PORT,
    dialect: config.DB_DIALECT,
    logging: false,
    dialectOptions:
      config.IS_DB_SECURE == 'true'
        ? {
            ssl: {
              rejectUnauthorized: false
            }
          }
        : {}
  }
)

const initializeDatabase = async () => {
  try {
    await sequelize.authenticate()
    logger.info('Sequelize database connection authenticated successfully!')
  } catch (err) {
    logger.error('Sequelize authentication error:', err.message)
    throw err
  }
  process.on('SIGINT', async () => {
    try {
      await sequelize.close()
      logger.info('Sequelize disconnected due to app termination')
    } catch (closeErr) {
      logger.error('Error closing Sequelize connection:', closeErr)
    }
    process.exit(0)
  })
}

initializeDatabase()

module.exports = { sequelize }
