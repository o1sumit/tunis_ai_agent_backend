const workspaceRepo = require('../repos/workspace.repo')
const workspaceUserRepo = require('../repos/workspace-user.repo')
const {
  NotFoundException,
  BadRequestException
} = require('../common/error-exceptions')

class WorkspaceService {
  async createWorkspace(userId, payload) {
    const workspace = await workspaceRepo.createWorkspace({
      name: payload.name,
      color: payload.color || null,
      user_id: userId
    })

    await workspaceUserRepo.createWorkspaceUser(workspace.id, userId)

    return {
      id: workspace.id,
      name: workspace.name,
      color: workspace.color,
      user_id: workspace.user_id,
      created_at: workspace.created_at
    }
  }

  async getWorkspace(workspaceId) {
    const workspace = await workspaceRepo.getWorkspaceById(workspaceId)
    if (!workspace) {
      throw new NotFoundException('Workspace not found')
    }

    return {
      id: workspace.id,
      name: workspace.name,
      color: workspace.color,
      user_id: workspace.user_id,
      created_at: workspace.created_at
    }
  }

  async listWorkspaces(userId) {
    const workspaces = await workspaceRepo.getWorkspacesByUserId(userId)

    return workspaces.map((workspace) => ({
      id: workspace.id,
      name: workspace.name,
      color: workspace.color,
      user_id: workspace.user_id,
      created_at: workspace.created_at
    }))
  }

  async updateWorkspace(workspaceId, userId, payload) {
    const workspace = await workspaceRepo.getWorkspaceById(workspaceId)
    if (!workspace) {
      throw new NotFoundException('Workspace not found')
    }

    if (workspace.user_id !== userId) {
      throw new BadRequestException('Unauthorized to update this workspace')
    }

    await workspaceRepo.updateWorkspace(workspaceId, {
      name: payload.name,
      color: payload.color
    })

    return await workspaceRepo.getWorkspaceById(workspaceId)
  }

  async deleteWorkspace(workspaceId, userId) {
    const workspace = await workspaceRepo.getWorkspaceById(workspaceId)
    if (!workspace) {
      throw new NotFoundException('Workspace not found')
    }

    if (workspace.user_id !== userId) {
      throw new BadRequestException('Unauthorized to delete this workspace')
    }

    await workspaceRepo.deleteWorkspace(workspaceId)
    return true
  }
}

module.exports = new WorkspaceService()
