const AsyncHandler = require('express-async-handler')
const {
  createWorkspace,
  getWorkspace,
  listWorkspaces,
  updateWorkspace,
  deleteWorkspace
} = require('../controllers/workspace.controller.js')
const Validator = require('../config/joi-validator')
const {
  createWorkspaceDto,
  updateWorkspaceDto
} = require('../dtos/workspace.dto.js')
const authJwt = require('../middlewares/authentication.middleware.js')

module.exports = function (app) {
  /**
   * @swagger
   * /workspaces:
   *   post:
   *     summary: Create a new workspace
   *     tags: [Workspaces]
   *     security:
   *       - bearerAuth: []
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - name
   *             properties:
   *               name:
   *                 type: string
   *                 example: Acme Sales Team
   *               color:
   *                 type: string
   *                 example: '#00D084'
   *     responses:
   *       201:
   *         description: Workspace created successfully
   *       400:
   *         description: Invalid input
   *       401:
   *         description: Unauthorized
   */
  app.post(
    '/workspaces',
    [authJwt],
    Validator.body(createWorkspaceDto),
    AsyncHandler(createWorkspace)
  )
  /**
   * @swagger
   * /workspaces:
   *   get:
   *     summary: List all workspaces for the user
   *     tags: [Workspaces]
   *     security:
   *       - bearerAuth: []
   *     responses:
   *       200:
   *         description: Workspaces retrieved successfully
   *       401:
   *         description: Unauthorized
   */
  app.get('/workspaces', [authJwt], AsyncHandler(listWorkspaces))
  /**
   * @swagger
   * /workspaces/{id}:
   *   get:
   *     summary: Get a specific workspace
   *     tags: [Workspaces]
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
   *         description: Workspace retrieved successfully
   *       404:
   *         description: Workspace not found
   *       401:
   *         description: Unauthorized
   */
  app.get('/workspaces/:id', [authJwt], AsyncHandler(getWorkspace))
  /**
   * @swagger
   * /workspaces/{id}:
   *   put:
   *     summary: Update a workspace
   *     tags: [Workspaces]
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
   *             required:
   *               - name
   *             properties:
   *               name:
   *                 type: string
   *                 example: Updated Workspace Name
   *               color:
   *                 type: string
   *                 example: '#FF5733'
   *     responses:
   *       200:
   *         description: Workspace updated successfully
   *       400:
   *         description: Invalid input
   *       401:
   *         description: Unauthorized
   *       404:
   *         description: Workspace not found
   */
  app.put(
    '/workspaces/:id',
    [authJwt],
    Validator.body(updateWorkspaceDto),
    AsyncHandler(updateWorkspace)
  )
  /**
   * @swagger
   * /workspaces/{id}:
   *   delete:
   *     summary: Delete a workspace
   *     tags: [Workspaces]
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
   *         description: Workspace deleted successfully
   *       401:
   *         description: Unauthorized
   *       404:
   *         description: Workspace not found
   */
  app.delete('/workspaces/:id', [authJwt], AsyncHandler(deleteWorkspace))
}
