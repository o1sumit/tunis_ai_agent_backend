const AsyncHandler = require('express-async-handler')
const humanTransferController = require('../controllers/human-transfer.controller.js')
const Validator = require('../config/joi-validator')
const {
  createHumanTransferDto,
  updateHumanTransferDto
} = require('../dtos/human-transfer.dto.js')
const authJwt = require('../middlewares/authentication.middleware.js')

module.exports = function (app) {
  /**
   * @swagger
   * /human-transfers:
   *   post:
   *     summary: Create a new human transfer destination
   *     tags: [Human Transfers]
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
   *               - agent_name
   *               - phone_number
   *             properties:
   *               workspace_id:
   *                 type: integer
   *               agent_name:
   *                 type: string
   *               phone_number:
   *                 type: string
   *               label_role:
   *                 type: string
   *     responses:
   *       201:
   *         description: Human transfer created successfully
   *       400:
   *         description: Invalid input
   *       401:
   *         description: Unauthorized
   */
  app.post(
    '/human-transfers',
    [authJwt],
    Validator.body(createHumanTransferDto),
    AsyncHandler(
      humanTransferController.createTransfer.bind(humanTransferController)
    )
  )

  /**
   * @swagger
   * /human-transfers:
   *   get:
   *     summary: List all human transfer destinations in a workspace
   *     tags: [Human Transfers]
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
   *         description: Human transfers retrieved successfully
   *       401:
   *         description: Unauthorized
   */
  app.get(
    '/human-transfers',
    [authJwt],
    AsyncHandler(
      humanTransferController.listTransfers.bind(humanTransferController)
    )
  )

  /**
   * @swagger
   * /human-transfers/{id}:
   *   get:
   *     summary: Get a specific human transfer destination
   *     tags: [Human Transfers]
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
   *         description: Human transfer retrieved successfully
   *       404:
   *         description: Human transfer not found
   *       401:
   *         description: Unauthorized
   */
  app.get(
    '/human-transfers/:id',
    [authJwt],
    AsyncHandler(
      humanTransferController.getTransfer.bind(humanTransferController)
    )
  )

  /**
   * @swagger
   * /human-transfers/{id}:
   *   put:
   *     summary: Update a human transfer destination
   *     tags: [Human Transfers]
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
   *               agent_name:
   *                 type: string
   *               phone_number:
   *                 type: string
   *               label_role:
   *                 type: string
   *               is_active:
   *                 type: boolean
   *     responses:
   *       200:
   *         description: Human transfer updated successfully
   *       400:
   *         description: Invalid input
   *       401:
   *         description: Unauthorized
   *       404:
   *         description: Human transfer not found
   */
  app.put(
    '/human-transfers/:id',
    [authJwt],
    Validator.body(updateHumanTransferDto),
    AsyncHandler(
      humanTransferController.updateTransfer.bind(humanTransferController)
    )
  )

  /**
   * @swagger
   * /human-transfers/{id}:
   *   delete:
   *     summary: Delete a human transfer destination
   *     tags: [Human Transfers]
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
   *         description: Human transfer deleted successfully
   *       401:
   *         description: Unauthorized
   *       404:
   *         description: Human transfer not found
   */
  app.delete(
    '/human-transfers/:id',
    [authJwt],
    AsyncHandler(
      humanTransferController.deleteTransfer.bind(humanTransferController)
    )
  )
}
