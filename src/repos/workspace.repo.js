const db = require('../models/index')
const Workspace = db.Workspace

class WorkspaceRepository {
  async createWorkspace(workspaceData) {
    return await Workspace.create(workspaceData)
  }

  async getWorkspaceById(id) {
    return await Workspace.findByPk(id, {
      include: ['user']
    })
  }

  async getWorkspacesByUserId(userId) {
    return await Workspace.findAll({
      where: { user_id: userId },
      include: ['user']
    })
  }

  async updateWorkspace(id, updateData) {
    return await Workspace.update(updateData, {
      where: { id }
    })
  }

  async deleteWorkspace(id) {
    return await Workspace.destroy({
      where: { id }
    })
  }
}

module.exports = new WorkspaceRepository()
