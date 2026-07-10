const humanTransferRepo = require('../repos/human-transfer.repo')
const {
  NotFoundException,
  BadRequestException,
  UnauthorizedException
} = require('../common/error-exceptions')
const db = require('../models/index')
const { Op } = require('sequelize')

const HumanTransfer = db.HumanTransfer
const Workspace = db.Workspace

class HumanTransferService {
  async createTransfer(data, userId) {
    const { workspace_id, agent_name, phone_number, label_role } = data

    const workspace = await Workspace.findByPk(workspace_id)
    if (!workspace) {
      throw new NotFoundException('Workspace not found')
    }

    const workspaceUser = await db.WorkspaceUser.findOne({
      where: { workspace_id, user_id: userId }
    })

    if (!workspaceUser && workspace.user_id !== userId) {
      throw new UnauthorizedException(
        'You do not have permission to add human transfers to this workspace'
      )
    }

    if (!agent_name || !phone_number) {
      throw new BadRequestException('Agent name and phone number are required')
    }

    const phoneNumbeExist = await HumanTransfer.findOne({
      where: {
        phone_number,
        workspace_id
      }
    })

    if (phoneNumbeExist) {
      throw new BadRequestException('phone number already exist')
    }

    const transfer = await humanTransferRepo.createTransfer({
      workspace_id,
      agent_name,
      phone_number,
      label_role,
      is_active: true
    })

    return {
      id: transfer.id,
      workspace_id: transfer.workspace_id,
      agent_name: transfer.agent_name,
      phone_number: transfer.phone_number,
      label_role: transfer.label_role,
      is_active: transfer.is_active,
      created_at: transfer.created_at
    }
  }

  async getTransfer(transferId, userId) {
    const transfer = await humanTransferRepo.getTransferById(transferId)
    if (!transfer) {
      throw new NotFoundException('Human transfer not found')
    }

    const workspaceUser = await db.WorkspaceUser.findOne({
      where: { workspace_id: transfer.workspace_id, user_id: userId }
    })

    if (!workspaceUser && transfer.workspace.user_id !== userId) {
      throw new UnauthorizedException(
        'You do not have permission to view this human transfer'
      )
    }

    return {
      id: transfer.id,
      workspace_id: transfer.workspace_id,
      agent_name: transfer.agent_name,
      phone_number: transfer.phone_number,
      label_role: transfer.label_role,
      is_active: transfer.is_active,
      created_at: transfer.created_at,
      updated_at: transfer.updated_at
    }
  }

  async listTransfers(workspaceId, userId) {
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
        'You do not have permission to view human transfers in this workspace'
      )
    }

    const transfers =
      await humanTransferRepo.getTransfersByWorkspace(workspaceId)

    return {
      transfers: transfers.map((transfer) => ({
        id: transfer.id,
        workspace_id: transfer.workspace_id,
        agent_name: transfer.agent_name,
        phone_number: transfer.phone_number,
        label_role: transfer.label_role,
        is_active: transfer.is_active,
        created_at: transfer.created_at
      }))
    }
  }

  async updateTransfer(transferId, updateData, userId) {
    const transfer = await humanTransferRepo.getTransferById(transferId)
    if (!transfer) {
      throw new NotFoundException('Human transfer not found')
    }

    const workspaceUser = await db.WorkspaceUser.findOne({
      where: { workspace_id: transfer.workspace_id, user_id: userId }
    })

    if (!workspaceUser && transfer.workspace.user_id !== userId) {
      throw new UnauthorizedException(
        'You do not have permission to update this human transfer'
      )
    }

    const phoneNumbeExist = await HumanTransfer.findOne({
      where: {
        phone_number: updateData.phone_number,
        workspace_id: transfer.workspace_id,
        id: {
          [Op.ne]: transfer.id
        }
      }
    })

    if (phoneNumbeExist) {
      throw new BadRequestException('phone number already exist')
    }

    const updatedTransfer = await humanTransferRepo.updateTransfer(
      transferId,
      updateData
    )

    return {
      id: updatedTransfer.id,
      workspace_id: updatedTransfer.workspace_id,
      agent_name: updatedTransfer.agent_name,
      phone_number: updatedTransfer.phone_number,
      label_role: updatedTransfer.label_role,
      is_active: updatedTransfer.is_active,
      updated_at: updatedTransfer.updated_at
    }
  }

  async deleteTransfer(transferId, userId) {
    const transfer = await humanTransferRepo.getTransferById(transferId)
    if (!transfer) {
      throw new NotFoundException('Human transfer not found')
    }

    const workspaceUser = await db.WorkspaceUser.findOne({
      where: { workspace_id: transfer.workspace_id, user_id: userId }
    })

    if (!workspaceUser && transfer.workspace.user_id !== userId) {
      throw new UnauthorizedError(
        'You do not have permission to delete this human transfer'
      )
    }

    await humanTransferRepo.deleteTransfer(transferId)

    return {
      id: transferId,
      message: 'Human transfer deleted successfully'
    }
  }
}

module.exports = new HumanTransferService()
