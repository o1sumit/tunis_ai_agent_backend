const AsyncHandler = require('express-async-handler')
const contactGroupController = require('../controllers/contact-group.controller.js')
const Validator = require('../config/joi-validator')
const {
  createContactGroupDto,
  updateContactGroupDto
} = require('../dtos/contact-group.dto.js')
const authJwt = require('../middlewares/authentication.middleware.js')

module.exports = function (app) {
  /**
   * @swagger
   * /contact-groups:
   *   post:
   *     summary: Create a new contact group
   *     tags: [Contact Groups]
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
   *               - name
   *             properties:
   *               workspace_id:
   *                 type: integer
   *               name:
   *                 type: string
   *     responses:
   *       201:
   *         description: Group created successfully
   *       400:
   *         description: Invalid input
   *       401:
   *         description: Unauthorized
   */
  app.post(
    '/contact-groups',
    [authJwt],
    Validator.body(createContactGroupDto),
    AsyncHandler(
      contactGroupController.createGroup.bind(contactGroupController)
    )
  )

  /**
   * @swagger
   * /contact-groups:
   *   get:
   *     summary: List all contact groups in a workspace
   *     tags: [Contact Groups]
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
   *         description: Groups retrieved successfully
   *       401:
   *         description: Unauthorized
   */
  app.get(
    '/contact-groups',
    [authJwt],
    AsyncHandler(contactGroupController.listGroups.bind(contactGroupController))
  )

  /**
   * @swagger
   * /contact-groups/{id}:
   *   get:
   *     summary: Get a specific contact group
   *     tags: [Contact Groups]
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
   *         description: Group retrieved successfully
   *       404:
   *         description: Group not found
   *       401:
   *         description: Unauthorized
   */
  app.get(
    '/contact-groups/:id',
    [authJwt],
    AsyncHandler(contactGroupController.getGroup.bind(contactGroupController))
  )

  /**
   * @swagger
   * /contact-groups/{id}:
   *   put:
   *     summary: Update a contact group
   *     tags: [Contact Groups]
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
   *               name:
   *                 type: string
   *               is_active:
   *                 type: boolean
   *     responses:
   *       200:
   *         description: Group updated successfully
   *       400:
   *         description: Invalid input
   *       401:
   *         description: Unauthorized
   *       404:
   *         description: Group not found
   */
  app.put(
    '/contact-groups/:id',
    [authJwt],
    Validator.body(updateContactGroupDto),
    AsyncHandler(
      contactGroupController.updateGroup.bind(contactGroupController)
    )
  )

  /**
   * @swagger
   * /contact-groups/{id}:
   *   delete:
   *     summary: Delete a contact group
   *     tags: [Contact Groups]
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
   *         description: Group deleted successfully
   *       401:
   *         description: Unauthorized
   *       404:
   *         description: Group not found
   */
  app.delete(
    '/contact-groups/:id',
    [authJwt],
    AsyncHandler(
      contactGroupController.deleteGroup.bind(contactGroupController)
    )
  )
}
