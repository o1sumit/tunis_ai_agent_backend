const workspaceService = require('../services/workspace.service')
const { SuccessResponceHandle } = require('../common/helper')

class WorkspaceController {
  async createWorkspace(req, res) {
    const userId = req.user.id
    const result = await workspaceService.createWorkspace(userId, req.body)
    return res
      .status(201)
      .send(
        SuccessResponceHandle(201, 'Workspace created successfully', result)
      )
  }

  async getWorkspace(req, res) {
    const { id } = req.params
    const result = await workspaceService.getWorkspace(id)
    return res
      .status(200)
      .send(
        SuccessResponceHandle(200, 'Workspace retrieved successfully', result)
      )
  }

  async listWorkspaces(req, res) {
    const userId = req.user.id
    const result = await workspaceService.listWorkspaces(userId)
    return res
      .status(200)
      .send(
        SuccessResponceHandle(
          200,
          'Workspaces retrieved successfully',
          result,
          { count: result.length }
        )
      )
  }

  async updateWorkspace(req, res) {
    const { id } = req.params
    const userId = req.user.id
    const result = await workspaceService.updateWorkspace(id, userId, req.body)
    return res
      .status(200)
      .send(
        SuccessResponceHandle(200, 'Workspace updated successfully', result)
      )
  }

  async deleteWorkspace(req, res) {
    const { id } = req.params
    const userId = req.user.id
    await workspaceService.deleteWorkspace(id, userId)
    return res
      .status(200)
      .send(SuccessResponceHandle(200, 'Workspace deleted successfully', null))
  }
}

module.exports = new WorkspaceController()
