const authService = require('../services/auth.service')
const { SuccessResponceHandle } = require('../common/helper')

class AuthController {
  async register(req, res) {
    const result = await authService.register(req.body)
    return res
      .status(201)
      .send(SuccessResponceHandle(201, 'User registered successfully', result))
  }

  async login(req, res) {
    const result = await authService.login(req.body)
    return res
      .status(200)
      .send(SuccessResponceHandle(200, 'Login successful', result))
  }

  async refreshAccessToken(req, res) {
    const { refresh_token } = req.body
    const result = await authService.refreshAccessToken(refresh_token)
    return res
      .status(200)
      .send(SuccessResponceHandle(200, 'Access token refreshed', result))
  }
}

module.exports = new AuthController()
