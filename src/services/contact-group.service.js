const contactGroupRepo = require('../repos/contact-group.repo')
const contactRepo = require('../repos/contact.repo')
const {
  NotFoundException,
  BadRequestException,
  UnauthorizedException
} = require('../common/error-exceptions')
const db = require('../models/index')

const Workspace = db.Workspace

class ContactGroupService {
  async createGroup(data, userId) {
    const { workspace_id, name } = data

    const workspace = await Workspace.findByPk(workspace_id)
    if (!workspace) {
      throw new NotFoundException('Workspace not found')
    }

    const workspaceUser = await db.WorkspaceUser.findOne({
      where: { workspace_id, user_id: userId }
    })

    if (!workspaceUser && workspace.user_id !== userId) {
      throw new UnauthorizedException(
        'You do not have permission to create groups in this workspace'
      )
    }

    const group = await contactGroupRepo.createGroup({
      workspace_id,
      name,
      is_active: true,
      contact_count: 0
    })

    return {
      id: group.id,
      workspace_id: group.workspace_id,
      name: group.name,
      is_active: group.is_active,
      contact_count: group.contact_count,
      created_at: group.created_at
    }
  }

  async getGroup(groupId, userId) {
    console.log({ groupId, userId })
    const group = await contactGroupRepo.getGroupById(groupId)
    if (!group) {
      throw new NotFoundException('Group not found')
    }

    const workspaceUser = await db.WorkspaceUser.findOne({
      where: { workspace_id: group.workspace_id, user_id: userId }
    })

    console.log(workspaceUser, 'workSpaceUser')

    if (!workspaceUser && group.workspace.user_id !== userId) {
      throw new UnauthorizedException(
        'You do not have permission to view this group'
      )
    }

    return {
      id: group.id,
      workspace_id: group.workspace_id,
      name: group.name,
      is_active: group.is_active,
      contact_count: group.contact_count,
      created_at: group.created_at,
      updated_at: group.updated_at
    }
  }

  async listGroups(workspaceId, userId) {
    if (!workspaceId) {
      throw new BadRequestException('workspace_id query parameter is required')
    }

    const workspace = await Workspace.findByPk(workspaceId)
    if (!workspace) {
      throw new NotFoundException('Workspace not found')
    }

    const workspaceUser = await db.WorkspaceUser.findOne({
      where: { workspace_id: workspaceId, user_id: userId }
    })

    if (!workspaceUser && workspace.user_id !== userId) {
      throw new UnauthorizedException(
        'You do not have permission to view groups in this workspace'
      )
    }

    const groups = await contactGroupRepo.getGroupsByWorkspace(workspaceId)

    return {
      groups: groups.map((group) => ({
        id: group.id,
        workspace_id: group.workspace_id,
        name: group.name,
        is_active: group.is_active,
        contact_count: group.contact_count,
        created_at: group.created_at
      }))
    }
  }

  async updateGroup(groupId, updateData, userId) {
    const group = await contactGroupRepo.getGroupById(groupId)
    if (!group) {
      throw new NotFoundException('Group not found')
    }

    const workspaceUser = await db.WorkspaceUser.findOne({
      where: { workspace_id: group.workspace_id, user_id: userId }
    })

    if (!workspaceUser && group.workspace.user_id !== userId) {
      throw new UnauthorizedException(
        'You do not have permission to update this group'
      )
    }

    const updatedGroup = await contactGroupRepo.updateGroup(groupId, updateData)

    return {
      id: updatedGroup.id,
      workspace_id: updatedGroup.workspace_id,
      name: updatedGroup.name,
      is_active: updatedGroup.is_active,
      updated_at: updatedGroup.updated_at
    }
  }

  async deleteGroup(groupId, userId) {
    const group = await contactGroupRepo.getGroupById(groupId)
    if (!group) {
      throw new NotFoundException('Group not found')
    }

    const workspaceUser = await db.WorkspaceUser.findOne({
      where: { workspace_id: group.workspace_id, user_id: userId }
    })

    if (!workspaceUser && group.workspace.user_id !== userId) {
      throw new UnauthorizedException(
        'You do not have permission to delete this group'
      )
    }

    await contactGroupRepo.deleteGroup(groupId)

    return {
      id: groupId,
      message: 'Group deleted successfully'
    }
  }
}

module.exports = new ContactGroupService()
