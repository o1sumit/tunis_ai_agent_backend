const AsyncHandler = require('express-async-handler')
const {
  sendInvite,
  acceptInvite,
  declineInvite,
  getPendingInvites
} = require('../controllers/workspace-invite.controller')
const Validator = require('../config/joi-validator')
const {
  sendInviteSchema,
  acceptInviteSchema,
  declineInviteSchema
} = require('../dtos/workspace-invite.dto')
const authJwt = require('../middlewares/authentication.middleware')

module.exports = function (app) {
  /**
   * @swagger
   * /workspace-invites:
   *   post:
   *     summary: Send workspace invitation
   *     tags: [Workspace Invites]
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
   *               - invitee_email
   *             properties:
   *               workspace_id:
   *                 type: integer
   *               invitee_email:
   *                 type: string
   *                 format: email
   *     responses:
   *       201:
   *         description: Invitation sent successfully
   *       400:
   *         description: Bad request
   *       401:
   *         description: Unauthorized
   */
  app.post(
    '/workspace-invites',
    [authJwt],
    Validator.body(sendInviteSchema),
    AsyncHandler(sendInvite)
  )

  /**
   * @swagger
   * /workspace-invites/accept:
   *   post:
   *     summary: Accept workspace invitation
   *     tags: [Workspace Invites]
   *     security:
   *       - bearerAuth: []
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - invite_id
   *             properties:
   *               invite_id:
   *                 type: string
   *                 format: uuid
   *     responses:
   *       200:
   *         description: Invitation accepted
   *       400:
   *         description: Bad request
   *       401:
   *         description: Unauthorized
   */
  app.post(
    '/workspace-invites/accept',
    [authJwt],
    Validator.body(acceptInviteSchema),
    AsyncHandler(acceptInvite)
  )

  /**
   * @swagger
   * /workspace-invites/decline:
   *   post:
   *     summary: Decline workspace invitation
   *     tags: [Workspace Invites]
   *     security:
   *       - bearerAuth: []
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - invite_id
   *             properties:
   *               invite_id:
   *                 type: string
   *                 format: uuid
   *     responses:
   *       200:
   *         description: Invitation declined
   *       400:
   *         description: Bad request
   *       401:
   *         description: Unauthorized
   */
  app.post(
    '/workspace-invites/decline',
    [authJwt],
    Validator.body(declineInviteSchema),
    AsyncHandler(declineInvite)
  )

  /**
   * @swagger
   * /workspace-invites/pending:
   *   get:
   *     summary: Get pending invitations for current user
   *     tags: [Workspace Invites]
   *     security:
   *       - bearerAuth: []
   *     responses:
   *       200:
   *         description: List of pending invitations
   *       401:
   *         description: Unauthorized
   */
  app.get(
    '/workspace-invites/pending',
    [authJwt],
    AsyncHandler(getPendingInvites)
  )
}
