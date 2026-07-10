const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const authRepo = require('../repos/auth.repo')
const authUtils = require('../utils/auth.utils')
const {
  ConflictException,
  UnauthorizedException
} = require('../common/error-exceptions')
const JWT = require('../config/auth.config')

class AuthService {
  async register(payload) {
    // Check if user already exists
    const existingUser = await authRepo.findUserByEmail(payload.email)
    if (existingUser) {
      throw new ConflictException('User already exists with this email')
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(payload.password, 10)

    // Create user
    const user = await authRepo.createUser({
      name: payload.name,
      email: payload.email,
      password: hashedPassword,
      company_name: payload.company_name,
      status: 1,
      salt: ''
    })

    const randomString = authUtils.randomStringGenerator()
    const randomString2 = authUtils.randomStringGenerator()

    // Generate tokens
    const accessToken = await authUtils.tokenGenerator({
      id: user.id,
      jti: randomString
    })
    const refreshToken = await authUtils.reftokenGenerator({
      id: user.id,
      jti: randomString2
    })

    // Store tokens
    await authUtils.storeAccessToken(user, randomString)
    await authUtils.storeRefreshToken(user, randomString2)

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      company_name: user.company_name,
      auth: {
        token_type: 'Bearer',
        access_token: accessToken,
        refresh_token: refreshToken,
        expiresIn: JWT.EXPIRES_IN
      }
    }
  }

  async login(payload) {
    // Find user by email
    const user = await authRepo.findUserByEmail(payload.email)
    if (!user) {
      throw new UnauthorizedException('Invalid email or password')
    }

    // Compare password
    const isPasswordValid = await bcrypt.compare(
      payload.password,
      user.password
    )
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password')
    }

    const randomString = authUtils.randomStringGenerator()
    const randomString2 = authUtils.randomStringGenerator()

    // Generate tokens
    const accessToken = await authUtils.tokenGenerator({
      id: user.id,
      jti: randomString
    })
    const refreshToken = await authUtils.reftokenGenerator({
      id: user.id,
      jti: randomString2
    })

    // Store tokens
    await authUtils.storeAccessToken(user, randomString)
    await authUtils.storeRefreshToken(user, randomString2)

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      company_name: user.company_name,
      auth: {
        token_type: 'Bearer',
        access_token: accessToken,
        refresh_token: refreshToken,
        expiresIn: JWT.EXPIRES_IN
      }
    }
  }

  async refreshAccessToken(refreshToken) {
    try {
      const decoded = jwt.verify(refreshToken, JWT.REFRESH_TOKEN_SECRET_KEY)

      const user = await authRepo.findUserById(decoded.id)
      if (!user) {
        throw new UnauthorizedException('User not found')
      }

      const randomString = authUtils.randomStringGenerator()

      // Generate new access token
      const tokenData = { id: user.id, jti: randomString }
      const newAccessToken = await authUtils.tokenGenerator(tokenData)

      // Store new access token
      await authUtils.storeAccessToken(user, randomString)

      return {
        tokenType: 'Bearer',
        accessToken: newAccessToken,
        expiresIn: JWT.EXPIRES_IN
      }
    } catch (error) {
      throw new UnauthorizedException('Invalid refresh token')
    }
  }
}

module.exports = new AuthService()
