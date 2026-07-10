const AsyncHandler = require('express-async-handler')
const phoneNumberController = require('../controllers/phone-number.controller.js')
const Validator = require('../config/joi-validator')
const {
  createPhoneNumberDto,
  updatePhoneNumberDto
} = require('../dtos/phone-number.dto.js')
const authJwt = require('../middlewares/authentication.middleware.js')

module.exports = function (app) {
  /**
   * @swagger
   * /phone-numbers:
   *   post:
   *     summary: Add a new phone number
   *     tags: [Phone Numbers]
   *     security:
   *       - bearerAuth: []
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - workspace_id
   *               - phone_number
   *               - provider
   *               - provider_credentials
   *             properties:
   *               workspace_id:
   *                 type: integer
   *               phone_number:
   *                 type: string
   *                 example: "+1 555-0100"
   *               friendly_label:
   *                 type: string
   *                 example: "Primary Support Line"
   *               provider:
   *                 type: string
   *                 enum: [twilio, vapi, telnyx]
   *               region_country:
   *                 type: string
   *                 example: "United States"
   *               linked_agent_id:
   *                 type: integer
   *               provider_credentials:
   *                 type: object
   *                 description: Provider-specific credentials
   *     responses:
   *       201:
   *         description: Phone number added successfully
   *       400:
   *         description: Invalid input
   *       401:
   *         description: Unauthorized
   *       409:
   *         description: Phone number already exists
   */
  app.post(
    '/phone-numbers',
    [authJwt],
    Validator.body(createPhoneNumberDto),
    AsyncHandler(
      phoneNumberController.createPhoneNumber.bind(phoneNumberController)
    )
  )

  /**
   * @swagger
   * /phone-numbers:
   *   get:
   *     summary: List all phone numbers in a workspace
   *     tags: [Phone Numbers]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: query
   *         name: workspace_id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Phone numbers retrieved successfully
   *       401:
   *         description: Unauthorized
   */
  app.get(
    '/phone-numbers',
    [authJwt],
    AsyncHandler(
      phoneNumberController.listPhoneNumbers.bind(phoneNumberController)
    )
  )

  /**
   * @swagger
   * /phone-numbers/{id}:
   *   get:
   *     summary: Get a specific phone number
   *     tags: [Phone Numbers]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Phone number retrieved successfully
   *       404:
   *         description: Phone number not found
   *       401:
   *         description: Unauthorized
   */
  app.get(
    '/phone-numbers/:id',
    [authJwt],
    AsyncHandler(
      phoneNumberController.getPhoneNumber.bind(phoneNumberController)
    )
  )

  /**
   * @swagger
   * /phone-numbers/{id}:
   *   put:
   *     summary: Update a phone number
   *     tags: [Phone Numbers]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               friendly_label:
   *                 type: string
   *               region_country:
   *                 type: string
   *               linked_agent_id:
   *                 type: integer
   *               is_active:
   *                 type: boolean
   *               provider_credentials:
   *                 type: object
   *     responses:
   *       200:
   *         description: Phone number updated successfully
   *       400:
   *         description: Invalid input
   *       401:
   *         description: Unauthorized
   *       404:
   *         description: Phone number not found
   */
  app.put(
    '/phone-numbers/:id',
    [authJwt],
    Validator.body(updatePhoneNumberDto),
    AsyncHandler(
      phoneNumberController.updatePhoneNumber.bind(phoneNumberController)
    )
  )

  /**
   * @swagger
   * /phone-numbers/{id}:
   *   delete:
   *     summary: Delete a phone number
   *     tags: [Phone Numbers]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Phone number deleted successfully
   *       401:
   *         description: Unauthorized
   *       404:
   *         description: Phone number not found
   */
  app.delete(
    '/phone-numbers/:id',
    [authJwt],
    AsyncHandler(
      phoneNumberController.deletePhoneNumber.bind(phoneNumberController)
    )
  )
}
