const inviteService = require('../services/workspace-invite.service')
const { SuccessResponceHandle } = require('../common/helper')

class WorkspaceInviteController {
  /**
   * Send workspace invitation
   * POST /workspace-invites/send
   */
  async sendInvite(req, res) {
    const result = await inviteService.sendInvite(req.body, req.userId)
    return res
      .status(201)
      .send(SuccessResponceHandle(201, 'Invitation sent successfully', result))
  }

  /**
   * Accept workspace invitation
   * POST /workspace-invites/accept
   */
  async acceptInvite(req, res) {
    const result = await inviteService.acceptInvite(
      req.body.invite_id,
      req.userId
    )
    return res
      .status(200)
      .send(SuccessResponceHandle(200, 'Invitation accepted', result))
  }

  /**
   * Decline workspace invitation
   * POST /workspace-invites/decline
   */
  async declineInvite(req, res) {
    const result = await inviteService.declineInvite(
      req.body.invite_id,
      req.userId
    )
    return res
      .status(200)
      .send(SuccessResponceHandle(200, 'Invitation declined', result))
  }

  /**
   * Get pending invitations for current user
   * GET /workspace-invites/pending
   */
  async getPendingInvites(req, res) {
    const result = await inviteService.getPendingInvites(req.userId)
    return res
      .status(200)
      .send(SuccessResponceHandle(200, 'Pending invitations retrieved', result))
  }

  /**
   * Get workspace invitations (admin view)
   * GET /workspace-invites/:workspace_id
   */
  async getWorkspaceInvites(req, res) {
    const result = await inviteService.getWorkspaceInvites(
      parseInt(req.params.workspace_id),
      req.userId
    )
    return res
      .status(200)
      .send(
        SuccessResponceHandle(200, 'Workspace invitations retrieved', result)
      )
  }

  /**
   * Get workspace members
   * GET /workspaces/:workspace_id/members
   */
  async getWorkspaceMembers(req, res) {
    const result = await inviteService.getWorkspaceMembers(
      parseInt(req.params.workspace_id),
      req.userId
    )
    return res
      .status(200)
      .send(SuccessResponceHandle(200, 'Workspace members retrieved', result))
  }

  /**
   * Remove user from workspace
   * DELETE /workspaces/:workspace_id/members/:user_id
   */
  async removeUserFromWorkspace(req, res) {
    const result = await inviteService.removeUserFromWorkspace(
      parseInt(req.params.workspace_id),
      parseInt(req.params.user_id),
      req.userId
    )
    return res
      .status(200)
      .send(SuccessResponceHandle(200, result.message, result))
  }
}

module.exports = new WorkspaceInviteController()
