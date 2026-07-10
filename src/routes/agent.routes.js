const AsyncHandler = require('express-async-handler')
const agentController = require('../controllers/agent.controller.js')
const Validator = require('../config/joi-validator')
const { createAgentDto, updateAgentDto } = require('../dtos/agent.dto.js')
const authJwt = require('../middlewares/authentication.middleware.js')
const { uploadDocuments } = require('../middlewares/multer.middleware')

module.exports = function (app) {
  /**
   * @swagger
   * /agents:
   *   post:
   *     summary: Create a new AI agent
   *     tags: [Agents]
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
   *               - voice
   *             properties:
   *               workspace_id:
   *                 type: integer
   *               name:
   *                 type: string
   *               template:
   *                 type: string
   *               voice:
   *                 type: string
   *               language:
   *                 type: string
   *               speaking_speed:
   *                 type: number
   *               opening_greeting:
   *                 type: string
   *               system_prompt:
   *                 type: string
   *               end_call_prompt:
   *                 type: string
   *               max_call_duration:
   *                 type: integer
   *               allow_interruptions:
   *                 type: boolean
   *     responses:
   *       201:
   *         description: Agent created successfully
   *       400:
   *         description: Invalid input
   *       401:
   *         description: Unauthorized
   */
  app.post(
    '/agents',
    [authJwt],
    Validator.body(createAgentDto),
    AsyncHandler(agentController.createAgent)
  )

  /**
   * @swagger
   * /agents:
   *   get:
   *     summary: List all agents in a workspace
   *     tags: [Agents]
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
   *         description: Agents retrieved successfully
   *       401:
   *         description: Unauthorized
   */
  app.get('/agents', [authJwt], AsyncHandler(agentController.listAgents))

  /**
   * @swagger
   * /agents/{id}:
   *   get:
   *     summary: Get a specific agent
   *     tags: [Agents]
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
   *         description: Agent retrieved successfully
   *       404:
   *         description: Agent not found
   *       401:
   *         description: Unauthorized
   */
  app.get('/agents/:id', [authJwt], AsyncHandler(agentController.getAgent))

  /**
   * @swagger
   * /agents/{id}:
   *   put:
   *     summary: Update an agent
   *     tags: [Agents]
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
   *               voice:
   *                 type: string
   *               language:
   *                 type: string
   *               speaking_speed:
   *                 type: number
   *               opening_greeting:
   *                 type: string
   *               system_prompt:
   *                 type: string
   *               end_call_prompt:
   *                 type: string
   *               max_call_duration:
   *                 type: integer
   *               allow_interruptions:
   *                 type: boolean
   *               status:
   *                 type: string
   *     responses:
   *       200:
   *         description: Agent updated successfully
   *       400:
   *         description: Invalid input
   *       401:
   *         description: Unauthorized
   *       404:
   *         description: Agent not found
   */
  app.put(
    '/agents/:id',
    [authJwt],
    Validator.body(updateAgentDto),
    AsyncHandler(agentController.updateAgent)
  )

  /**
   * @swagger
   * /agents/{id}:
   *   delete:
   *     summary: Delete an agent
   *     tags: [Agents]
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
   *         description: Agent deleted successfully
   *       401:
   *         description: Unauthorized
   *       404:
   *         description: Agent not found
   */
  app.delete(
    '/agents/:id',
    [authJwt],
    AsyncHandler(agentController.deleteAgent)
  )

  /**
   * @swagger
   * /agents/{id}/knowledge:
   *   post:
   *     summary: Add knowledge base and tools to an agent
   *     tags: [Agents]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     requestBody:
   *       required: false
   *       content:
   *         multipart/form-data:
   *           schema:
   *             type: object
   *             properties:
   *               documents:
   *                 type: array
   *                 items:
   *                   type: string
   *                   format: binary
   *               websites:
   *                 type: string
   *                 description: Comma-separated list of website URLs
   *               tools:
   *                 type: string
   *                 description: JSON array of tools configuration
   *     responses:
   *       201:
   *         description: Knowledge added successfully
   *       400:
   *         description: Invalid input
   *       401:
   *         description: Unauthorized
   *       404:
   *         description: Agent not found
   */
  app.post(
    '/agents/:id/knowledge',
    [authJwt],
    uploadDocuments('documents', 10),
    AsyncHandler(agentController.addAgentKnowledge.bind(agentController))
  )
}
