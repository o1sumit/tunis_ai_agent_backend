const passport = require('passport')

const db = require('../models')
const AccessToken = db.AccessToken

const { HttpStatus } = require('../common/error-exceptions')

module.exports = (req, res, next) => {
  passport.authenticate('jwt', { session: false }, async (err, user) => {
    if (!user) {
      return res.status(HttpStatus.UNAUTHORIZED_EXCEPTION).send({
        status: false,
        message: 'Unauthorized'
      })
    }
    const exist = await AccessToken.findOne({
      where: {
        token: user.jti,
        is_revoked: false,
        user_id: user.dataValues.id
      }
    })
    if (!exist) {
      return res.status(HttpStatus.UNAUTHORIZED_EXCEPTION).send({
        status: false,
        message: 'Unauthorized'
      })
    }
    const jti = user.jti
    req.user = { ...user.dataValues, jti }
    req.userId = user.dataValues.id
    return next()
  })(req, res, next)
}
