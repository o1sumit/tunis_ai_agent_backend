const db = require('../models/index')
const { v4: uuidv4 } = require('uuid')

const UserInviteHistory = db.UserInviteHistory
const User = db.User
const Workspace = db.Workspace
const WorkspaceUser = db.WorkspaceUser

/**
 * Create a new workspace invitation
 * @param {Object} inviteData - Invitation data
 * @param {number} inviteData.workspace_id - Workspace ID
 * @param {number} inviteData.invited_by_user_id - User ID who sent invite
 * @param {string} inviteData.invitee_email - Email of invitee
 * @returns {Promise} Created invitation
 */
exports.createInvite = async (inviteData) => {
  const invite_id = uuidv4()

  const invite = await UserInviteHistory.create({
    invite_id,
    workspace_id: inviteData.workspace_id,
    invited_by_user_id: inviteData.invited_by_user_id,
    invitee_email: inviteData.invitee_email,
    status: 'pending',
    sent_date_time: new Date()
  })

  return invite
}

/**
 * Get invitation by ID
 * @param {string} invite_id - Invitation ID
 * @returns {Promise} Invitation with related data
 */
exports.getInviteById = async (invite_id) => {
  const invite = await UserInviteHistory.findByPk(invite_id, {
    include: [
      {
        model: Workspace,
        as: 'workspace',
        attributes: ['id', 'name', 'color', 'user_id']
      },
      {
        model: User,
        as: 'invited_by_user',
        attributes: ['id', 'name', 'email']
      }
    ]
  })

  return invite
}

/**
 * Get pending invites for an email
 * @param {string} email - Email address
 * @returns {Promise} Array of pending invitations
 */
exports.getPendingInvitesByEmail = async (email) => {
  const invites = await UserInviteHistory.findAll({
    where: {
      invitee_email: email.toLowerCase(),
      status: 'pending'
    },
    include: [
      {
        model: Workspace,
        as: 'workspace',
        attributes: ['id', 'name', 'color', 'user_id']
      },
      {
        model: User,
        as: 'invited_by_user',
        attributes: ['id', 'name', 'email']
      }
    ],
    order: [['sent_date_time', 'DESC']]
  })

  return invites
}

/**
 * Get all invites for a workspace
 * @param {number} workspace_id - Workspace ID
 * @returns {Promise} Array of invitations
 */
exports.getInvitesByWorkspace = async (workspace_id) => {
  const invites = await UserInviteHistory.findAll({
    where: {
      workspace_id
    },
    include: [
      {
        model: User,
        as: 'invited_by_user',
        attributes: ['id', 'name', 'email']
      }
    ],
    order: [['sent_date_time', 'DESC']]
  })

  return invites
}

/**
 * Update invite status
 * @param {string} invite_id - Invitation ID
 * @param {string} status - New status (accepted, declined, expired)
 * @returns {Promise} Updated invitation
 */
exports.updateInviteStatus = async (invite_id, status) => {
  const update_data = {
    status,
    responded_date_time: new Date()
  }

  const invite = await UserInviteHistory.update(update_data, {
    where: { invite_id },
    returning: true
  })

  return invite[1][0]
}

/**
 * Check if user already exists in workspace
 * @param {number} workspace_id - Workspace ID
 * @param {number} user_id - User ID
 * @returns {Promise} WorkspaceUser record or null
 */
exports.checkWorkspaceUserExists = async (workspace_id, user_id) => {
  const workspaceUser = await WorkspaceUser.findOne({
    where: {
      workspace_id,
      user_id
    }
  })

  return workspaceUser
}

/**
 * Add user to workspace
 * @param {number} workspace_id - Workspace ID
 * @param {number} user_id - User ID
 * @returns {Promise} Created WorkspaceUser record
 */
exports.addUserToWorkspace = async (workspace_id, user_id) => {
  const workspaceUser = await WorkspaceUser.create({
    workspace_id,
    user_id,
    joined_date_time: new Date()
  })

  return workspaceUser
}

/**
 * Get all workspaces for a user
 * @param {number} user_id - User ID
 * @returns {Promise} Array of workspaces
 */
exports.getUserWorkspaces = async (user_id) => {
  const workspaces = await WorkspaceUser.findAll({
    where: {
      user_id
    },
    include: [
      {
        model: Workspace,
        as: 'workspace',
        attributes: ['id', 'name', 'color']
      }
    ]
  })

  return workspaces
}

/**
 * Get all users in a workspace
 * @param {number} workspace_id - Workspace ID
 * @returns {Promise} Array of users
 */
exports.getWorkspaceUsers = async (workspace_id) => {
  const users = await WorkspaceUser.findAll({
    where: {
      workspace_id
    },
    include: [
      {
        model: User,
        as: 'user',
        attributes: ['id', 'name', 'email']
      }
    ]
  })

  return users
}

/**
 * Delete user from workspace
 * @param {number} workspace_id - Workspace ID
 * @param {number} user_id - User ID
 * @returns {Promise} Number of deleted records
 */
exports.removeUserFromWorkspace = async (workspace_id, user_id) => {
  const result = await WorkspaceUser.destroy({
    where: {
      workspace_id,
      user_id
    }
  })

  return result
}
