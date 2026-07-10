const AsyncHandler = require('express-async-handler')
const {
  register,
  login,
  refreshAccessToken
} = require('../controllers/auth.controller.js')
const Validator = require('../config/joi-validator')
const { registerDto, loginDto } = require('../dtos/auth.dto.js')

module.exports = function (app) {
  app.use(function (req, res, next) {
    res.header(
      'Access-Control-Allow-Headers',
      'x-access-token, Origin, Content-Type, Accept'
    )
    next()
  })
  /**
   * @swagger
   * /auth/register:
   *   post:
   *     summary: Register a new user
   *     tags: [Authentication]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - name
   *               - email
   *               - password
   *               - company_name
   *             properties:
   *               name:
   *                 type: string
   *                 example: John Doe
   *               email:
   *                 type: string
   *                 format: email
   *                 example: user@example.com
   *               password:
   *                 type: string
   *                 format: password
   *                 example: strongPassword123
   *               company_name:
   *                 type: string
   *                 example: Acme Corp
   *     responses:
   *       201:
   *         description: User registered successfully
   *       409:
   *         description: User already exists
   *       500:
   *         description: Server error
   */
  app.post(
    '/auth/register',
    Validator.body(registerDto),
    AsyncHandler(register)
  )
  /**
   * @swagger
   * /auth/login:
   *   post:
   *     summary: Authenticate a user and get tokens
   *     tags: [Authentication]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - email
   *               - password
   *             properties:
   *               email:
   *                 type: string
   *                 format: email
   *                 example: user@example.com
   *               password:
   *                 type: string
   *                 format: password
   *                 example: strongPassword123
   *     responses:
   *       200:
   *         description: Login successful
   *       401:
   *         description: Invalid credentials
   *       500:
   *         description: Server error
   */
  app.post('/auth/login', Validator.body(loginDto), AsyncHandler(login))

  /**
   * @swagger
   * /auth/refresh:
   *   post:
   *     summary: Refresh access token using refresh token
   *     tags: [Authentication]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - refresh_token
   *             properties:
   *               refresh_token:
   *                 type: string
   *                 example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   *     responses:
   *       200:
   *         description: Access token refreshed
   *       401:
   *         description: Invalid refresh token
   *       500:
   *         description: Server error
   */
  app.post('/auth/refresh', AsyncHandler(refreshAccessToken))
}
