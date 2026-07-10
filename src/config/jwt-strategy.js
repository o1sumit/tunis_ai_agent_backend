const passport = require('passport')
const JWT = require('../config/auth.config')
const db = require('../models/index')
const User = db.User
const { ExtractJwt, Strategy: JWTstratagy } = require('passport-jwt')

const options = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: JWT.SECRET
}

passport.use(
  new JWTstratagy(options, async (jwtPayload, done) => {
    try {
      const user = await User.findOne({
        where: {
          id: jwtPayload.id
        }
      })
      if (!user) {
        return done(null, false)
      }
      delete user.password
      return done(null, { ...user, jti: jwtPayload.jti })
    } catch (error) {
      console.log(error)
      return done(error, false)
    }
  })
)
