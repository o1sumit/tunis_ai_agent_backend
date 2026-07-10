const { UserRole } = require('../models')
const { logger } = require('../utils/logger')
const userRolesData = require('./user_roles.seeder')

async function seedUserRoles() {
  try {
    const roleExists = await UserRole.count()
    if (!roleExists) {
      logger.info(`Seeding User Roles...`)
      const result = await UserRole.bulkCreate(userRolesData, {
        ignoreDuplicates: true,
        returning: true
      })
      logger.info(`✅ Successfully seeded ${result.length} user roles`)
    }
  } catch (error) {
    logger.error('❌ Error seeding user roles:', error)
    throw error
  }
}

async function runAllSeeds() {
  try {
    await seedUserRoles()
  } catch (err) {
    logger.error('Seed failed:', err)
  }
}

module.exports = { runAllSeeds }
