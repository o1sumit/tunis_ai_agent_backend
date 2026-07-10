const inviteRepo = require('../repos/workspace-invite.repo')
const { sendInviteEmail } = require('../utils/send-mail')
const {
  NotFoundError,
  BadRequestError,
  UnauthorizedError
} = require('../common/error-exceptions')
const db = require('../models/index')

const User = db.User
const Workspace = db.Workspace

/**
 * Send workspace invitation
 * @param {Object} data - Invitation data
 * @param {number} data.workspace_id - Workspace ID to invite to
 * @param {string} data.invitee_email - Email of person to invite
 * @param {number} userId - ID of user sending invite (from JWT)
 * @returns {Promise} Invitation details
 */
exports.sendInvite = async (data, userId) => {
  const { workspace_id, invitee_email } = data

  // Check if workspace exists and user has permission
  const workspace = await Workspace.findByPk(workspace_id)
  if (!workspace) {
    throw new NotFoundError('Workspace not found')
  }

  // Only workspace owner or members can send invites
  if (workspace.user_id !== userId) {
    throw new UnauthorizedError(
      'You do not have permission to invite users to this workspace'
    )
  }

  // Check if user is trying to invite themselves
  const currentUser = await User.findByPk(userId)
  if (currentUser.email.toLowerCase() === invitee_email.toLowerCase()) {
    throw new BadRequestError('You cannot invite yourself')
  }

  // Check if invitee already exists in workspace
  const inviteeUser = await User.findOne({
    where: { email: invitee_email.toLowerCase() }
  })

  if (inviteeUser) {
    const exists = await inviteRepo.checkWorkspaceUserExists(
      workspace_id,
      inviteeUser.id
    )
    if (exists) {
      throw new BadRequestError(
        'This user is already a member of the workspace'
      )
    }
  }

  // Create invitation record
  const invite = await inviteRepo.createInvite({
    workspace_id,
    invited_by_user_id: userId,
    invitee_email: invitee_email.toLowerCase()
  })

  // Send invitation email
  try {
    await sendInviteEmail({
      invitee_email: invitee_email.toLowerCase(),
      workspace_name: workspace.name,
      invited_by_user_name: currentUser.name,
      invite_id: invite.invite_id
    })
  } catch (error) {
    console.error('Error sending invite email:', error)
    // Don't throw error - invite is still created but email failed
    // Frontend should show this to user
  }

  return {
    invite_id: invite.invite_id,
    workspace_id: invite.workspace_id,
    invitee_email: invite.invitee_email,
    status: invite.status,
    sent_date_time: invite.sent_date_time
  }
}

/**
 * Accept workspace invitation
 * @param {string} invite_id - Invitation ID
 * @param {number} userId - ID of user accepting (from JWT)
 * @returns {Promise} Acceptance details with workspace info
 */
exports.acceptInvite = async (invite_id, userId) => {
  // Get invitation
  const invite = await inviteRepo.getInviteById(invite_id)
  if (!invite) {
    throw new NotFoundError('Invitation not found or has expired')
  }

  if (invite.status !== 'pending') {
    throw new BadRequestError(
      `This invitation has already been ${invite.status}`
    )
  }

  // Get current user
  const user = await User.findByPk(userId)
  if (!user) {
    throw new NotFoundError('User not found')
  }

  // Check if email matches
  if (user.email.toLowerCase() !== invite.invitee_email.toLowerCase()) {
    throw new UnauthorizedError(
      'This invitation was sent to a different email address'
    )
  }

  // Check if user already in workspace
  const exists = await inviteRepo.checkWorkspaceUserExists(
    invite.workspace_id,
    userId
  )
  if (exists) {
    throw new BadRequestError('You are already a member of this workspace')
  }

  // Add user to workspace
  await inviteRepo.addUserToWorkspace(invite.workspace_id, userId)

  // Update invite status
  const updatedInvite = await inviteRepo.updateInviteStatus(
    invite_id,
    'accepted'
  )

  return {
    invite_id: updatedInvite.invite_id,
    workspace_id: updatedInvite.workspace_id,
    status: updatedInvite.status,
    workspace_name: invite.workspace.name,
    workspace_color: invite.workspace.color,
    responded_date_time: updatedInvite.responded_date_time
  }
}

/**
 * Decline workspace invitation
 * @param {string} invite_id - Invitation ID
 * @param {number} userId - ID of user declining (from JWT)
 * @returns {Promise} Decline details
 */
exports.declineInvite = async (invite_id, userId) => {
  // Get invitation
  const invite = await inviteRepo.getInviteById(invite_id)
  if (!invite) {
    throw new NotFoundError('Invitation not found or has expired')
  }

  if (invite.status !== 'pending') {
    throw new BadRequestError(
      `This invitation has already been ${invite.status}`
    )
  }

  // Get current user
  const user = await User.findByPk(userId)
  if (!user) {
    throw new NotFoundError('User not found')
  }

  // Check if email matches
  if (user.email.toLowerCase() !== invite.invitee_email.toLowerCase()) {
    throw new UnauthorizedError(
      'This invitation was sent to a different email address'
    )
  }

  // Update invite status
  const updatedInvite = await inviteRepo.updateInviteStatus(
    invite_id,
    'declined'
  )

  return {
    invite_id: updatedInvite.invite_id,
    workspace_id: updatedInvite.workspace_id,
    status: updatedInvite.status,
    responded_date_time: updatedInvite.responded_date_time
  }
}

/**
 * Get pending invitations for current user
 * @param {number} userId - ID of current user (from JWT)
 * @returns {Promise} Array of pending invitations
 */
exports.getPendingInvites = async (userId) => {
  // Get current user
  const user = await User.findByPk(userId)
  if (!user) {
    throw new NotFoundError('User not found')
  }

  // Get all pending invites for this user's email
  const invites = await inviteRepo.getPendingInvitesByEmail(user.email)

  return invites.map((invite) => ({
    invite_id: invite.invite_id,
    workspace_id: invite.workspace_id,
    workspace_name: invite.workspace.name,
    workspace_color: invite.workspace.color,
    invited_by_user_name: invite.invited_by_user.name,
    invited_by_user_email: invite.invited_by_user.email,
    invitee_email: invite.invitee_email,
    status: invite.status,
    sent_date_time: invite.sent_date_time
  }))
}

/**
 * Get workspace invitations (admin view)
 * @param {number} workspace_id - Workspace ID
 * @param {number} userId - ID of requesting user (must be owner)
 * @returns {Promise} Array of all invitations
 */
exports.getWorkspaceInvites = async (workspace_id, userId) => {
  // Check if workspace exists and user is owner
  const workspace = await Workspace.findByPk(workspace_id)
  if (!workspace) {
    throw new NotFoundError('Workspace not found')
  }

  if (workspace.user_id !== userId) {
    throw new UnauthorizedError('Only workspace owner can view invitations')
  }

  // Get all invites for workspace
  const invites = await inviteRepo.getInvitesByWorkspace(workspace_id)

  return invites.map((invite) => ({
    invite_id: invite.invite_id,
    invitee_email: invite.invitee_email,
    invited_by_user_name: invite.invited_by_user.name,
    status: invite.status,
    sent_date_time: invite.sent_date_time,
    responded_date_time: invite.responded_date_time
  }))
}

/**
 * Get workspace members
 * @param {number} workspace_id - Workspace ID
 * @param {number} userId - ID of requesting user (must be member)
 * @returns {Promise} Array of workspace members
 */
exports.getWorkspaceMembers = async (workspace_id, userId) => {
  // Check if user is member of workspace
  const userInWorkspace = await inviteRepo.checkWorkspaceUserExists(
    workspace_id,
    userId
  )
  if (!userInWorkspace) {
    throw new UnauthorizedError('You are not a member of this workspace')
  }

  // Get all members
  const members = await inviteRepo.getWorkspaceUsers(workspace_id)

  return members.map((member) => ({
    user_id: member.user.id,
    name: member.user.name,
    email: member.user.email,
    joined_date_time: member.joined_date_time
  }))
}

/**
 * Remove user from workspace
 * @param {number} workspace_id - Workspace ID
 * @param {number} target_user_id - User ID to remove
 * @param {number} userId - ID of requesting user (must be owner)
 * @returns {Promise} Removal confirmation
 */
exports.removeUserFromWorkspace = async (
  workspace_id,
  target_user_id,
  userId
) => {
  // Check if workspace exists and user is owner
  const workspace = await Workspace.findByPk(workspace_id)
  if (!workspace) {
    throw new NotFoundError('Workspace not found')
  }

  if (workspace.user_id !== userId) {
    throw new UnauthorizedError('Only workspace owner can remove members')
  }

  // Cannot remove owner
  if (workspace.user_id === target_user_id) {
    throw new BadRequestError('Cannot remove workspace owner')
  }

  // Remove user
  const result = await inviteRepo.removeUserFromWorkspace(
    workspace_id,
    target_user_id
  )

  if (result === 0) {
    throw new NotFoundError('User is not a member of this workspace')
  }

  return {
    message: 'User removed from workspace successfully',
    workspace_id,
    removed_user_id: target_user_id
  }
}
