const db = require('../models/index')

const WorkspaceUser = db.WorkspaceUser
const User = db.User
const Workspace = db.Workspace

class WorkspaceUserRepository {
  async createWorkspaceUser(workspace_id, user_id) {
    const workspaceUser = await WorkspaceUser.create({
      workspace_id,
      user_id,
      joined_date_time: new Date()
    })

    return workspaceUser
  }

  async getWorkspaceUserById(workspace_id, user_id) {
    const workspaceUser = await WorkspaceUser.findOne({
      where: {
        workspace_id,
        user_id
      },
      include: [
        {
          model: Workspace,
          as: 'workspace',
          attributes: ['id', 'name', 'color', 'user_id']
        },
        {
          model: User,
          as: 'user',
          attributes: ['id', 'name', 'email']
        }
      ]
    })

    return workspaceUser
  }

  async checkWorkspaceUserExists(workspace_id, user_id) {
    const workspaceUser = await WorkspaceUser.findOne({
      where: {
        workspace_id,
        user_id
      }
    })

    return workspaceUser
  }

  async getWorkspaceUsers(workspace_id) {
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
      ],
      order: [['joined_date_time', 'ASC']]
    })

    return users
  }

  async getUserWorkspaces(user_id) {
    const workspaces = await WorkspaceUser.findAll({
      where: {
        user_id
      },
      include: [
        {
          model: Workspace,
          as: 'workspace',
          attributes: ['id', 'name', 'color', 'user_id']
        }
      ],
      order: [['joined_date_time', 'ASC']]
    })

    return workspaces
  }

  async updateWorkspaceUser(workspace_id, user_id, updateData) {
    const result = await WorkspaceUser.update(updateData, {
      where: {
        workspace_id,
        user_id
      },
      returning: true
    })

    return result[1][0]
  }

  async deleteWorkspaceUser(workspace_id, user_id) {
    const result = await WorkspaceUser.destroy({
      where: {
        workspace_id,
        user_id
      }
    })

    return result
  }

  async getWorkspaceUsersByWorkspace(workspace_id) {
    const workspaceUsers = await WorkspaceUser.findAll({
      where: {
        workspace_id
      },
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['id', 'name', 'email', 'company_name']
        }
      ],
      order: [['joined_date_time', 'DESC']]
    })

    return workspaceUsers
  }

  async getWorkspaceUserCount(workspace_id) {
    const count = await WorkspaceUser.count({
      where: {
        workspace_id
      }
    })

    return count
  }
}

module.exports = new WorkspaceUserRepository()
