const db = require('../models/index')
const AccessToken = db.AccessToken
const RefreshToken = db.RefreshToken
const jwt = require('jsonwebtoken')
const JWT = require('../config/auth.config')
const Hours = 8760
const moment = require('moment')

/**
 * JWT Token Generator
 * @param {*} data
 * @returns
 */
exports.tokenGenerator = async (data) => {
  return await jwt.sign(data, JWT.SECRET, { expiresIn: JWT.EXPIRES_IN })
}

/**
 * JWT Token Generator
 * @param {*} data
 * @returns
 */
exports.reftokenGenerator = async (data) => {
  return await jwt.sign(data, JWT.REFRESH_TOKEN_SECRET_KEY, {
    expiresIn: JWT.REFRESH_TOKEN_EXPIRES_IN
  })
}

/**
 * Store access token to database
 * @param {*} user
 * @param {*} cryptoString
 * @returns
 */
exports.storeAccessToken = async (user, cryptoString) => {
  const expiredAt = moment(new Date())
    .utc()
    .add(Hours, 'hours')
    .format('YYYY-MM-DD hh:mm:ss')

  const data = await AccessToken.create({
    token: cryptoString,
    user_id: user.dataValues.id,
    expires_at: expiredAt
  })

  return true
}

/**
 * Store refresh token to database
 * @param {*} user
 * @param {*} cryptoString
 * @returns
 */
exports.storeRefreshToken = async (user, cryptoString) => {
  const expiredAt = moment(new Date())
    .utc()
    .add(Hours, 'hours')
    .format('YYYY-MM-DD hh:mm:ss')

  const data = await RefreshToken.create({
    token: cryptoString,
    user_id: user.dataValues.id,
    expires_at: expiredAt
  })

  return true
}

/**
 * Random string generator
 * @param {*} givenLength
 * @returns
 */
exports.randomStringGenerator = (givenLength = 70) => {
  const characters =
    givenLength > 10
      ? 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
      : '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

  const length = givenLength
  let randomStr = ''

  for (let i = 0; i < length; i++) {
    const randomNum = Math.floor(Math.random() * characters.length)
    randomStr += characters[randomNum]
  }
  return randomStr
}

/**
 * Random number generator
 * @param {*} givenLength
 * @returns
 */
exports.randomNumberGenerator = async (givenLength) => {
  const characters = '123456789'
  const length = givenLength
  let randomStr = ''

  for (let i = 0; i < length; i++) {
    const randomNum = Math.floor(Math.random() * characters.length)
    randomStr += characters[randomNum]
  }
  return randomStr
}
