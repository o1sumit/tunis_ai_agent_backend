const db = require('../models/index')
const User = db.User

class AuthRepository {
  async findUserByEmail(email) {
    return await User.findOne({
      where: { email }
    })
  }

  async createUser(userData) {
    return await User.create(userData)
  }

  async findUserById(id) {
    return await User.findByPk(id)
  }
}

module.exports = new AuthRepository()
