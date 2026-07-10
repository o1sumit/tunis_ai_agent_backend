const phoneNumberRepo = require('../repos/phone-number.repo')
const {
  NotFoundError,
  BadRequestError,
  UnauthorizedError,
  ConflictException
} = require('../common/error-exceptions')
const db = require('../models/index')

const Workspace = db.Workspace
const AIAgent = db.AIAgent

class PhoneNumberService {
  async createPhoneNumber(data, userId) {
    const {
      workspace_id,
      phone_number,
      friendly_label,
      provider,
      region_country,
      linked_agent_id,
      provider_credentials
    } = data

    const workspace = await Workspace.findByPk(workspace_id)
    if (!workspace) {
      throw new NotFoundError('Workspace not found')
    }

    const workspaceUser = await db.WorkspaceUser.findOne({
      where: { workspace_id, user_id: userId }
    })

    if (!workspaceUser && workspace.user_id !== userId) {
      throw new UnauthorizedError(
        'You do not have permission to add phone numbers to this workspace'
      )
    }

    const existingPhone =
      await phoneNumberRepo.getPhoneNumberByNumber(phone_number)
    if (existingPhone) {
      throw new ConflictException('This phone number is already in use')
    }

    if (linked_agent_id) {
      const agent = await AIAgent.findByPk(linked_agent_id)
      if (!agent) {
        throw new NotFoundError('Linked agent not found')
      }
      if (agent.workspace_id !== workspace_id) {
        throw new BadRequestError(
          'Linked agent must belong to the same workspace'
        )
      }
    }

    const phoneNumberObj = await phoneNumberRepo.createPhoneNumber({
      workspace_id,
      phone_number,
      friendly_label,
      provider,
      region_country,
      linked_agent_id,
      provider_credentials,
      is_active: true
    })

    return {
      id: phoneNumberObj.id,
      workspace_id: phoneNumberObj.workspace_id,
      phone_number: phoneNumberObj.phone_number,
      friendly_label: phoneNumberObj.friendly_label,
      provider: phoneNumberObj.provider,
      region_country: phoneNumberObj.region_country,
      linked_agent_id: phoneNumberObj.linked_agent_id,
      is_active: phoneNumberObj.is_active,
      created_at: phoneNumberObj.created_at
    }
  }

  async getPhoneNumber(phoneId, userId) {
    const phoneNumber = await phoneNumberRepo.getPhoneNumberById(phoneId)
    if (!phoneNumber) {
      throw new NotFoundError('Phone number not found')
    }

    const workspaceUser = await db.WorkspaceUser.findOne({
      where: { workspace_id: phoneNumber.workspace_id, user_id: userId }
    })

    if (!workspaceUser && phoneNumber.workspace.user_id !== userId) {
      throw new UnauthorizedError(
        'You do not have permission to view this phone number'
      )
    }

    return {
      id: phoneNumber.id,
      workspace_id: phoneNumber.workspace_id,
      phone_number: phoneNumber.phone_number,
      friendly_label: phoneNumber.friendly_label,
      provider: phoneNumber.provider,
      region_country: phoneNumber.region_country,
      linked_agent_id: phoneNumber.linked_agent_id,
      linked_agent_name: phoneNumber.linked_agent?.name || null,
      is_active: phoneNumber.is_active,
      provider_credentials: phoneNumber.provider_credentials,
      created_at: phoneNumber.created_at,
      updated_at: phoneNumber.updated_at
    }
  }

  async listPhoneNumbers(workspaceId, userId) {
    if (!workspaceId) {
      throw new BadRequestError('workspace_id query parameter is required')
    }

    const workspace = await Workspace.findByPk(workspaceId)
    if (!workspace) {
      throw new NotFoundError('Workspace not found')
    }

    const workspaceUser = await db.WorkspaceUser.findOne({
      where: { workspace_id: workspaceId, user_id: userId }
    })

    if (!workspaceUser && workspace.user_id !== userId) {
      throw new UnauthorizedError(
        'You do not have permission to view phone numbers in this workspace'
      )
    }

    const phoneNumbers =
      await phoneNumberRepo.getPhoneNumbersByWorkspace(workspaceId)

    return phoneNumbers.map((phone) => ({
      id: phone.id,
      workspace_id: phone.workspace_id,
      phone_number: phone.phone_number,
      friendly_label: phone.friendly_label,
      provider: phone.provider,
      region_country: phone.region_country,
      linked_agent_id: phone.linked_agent_id,
      linked_agent_name: phone.linked_agent?.name || null,
      is_active: phone.is_active,
      created_at: phone.created_at
    }))
  }

  async updatePhoneNumber(phoneId, updateData, userId) {
    const phoneNumber = await phoneNumberRepo.getPhoneNumberById(phoneId)
    if (!phoneNumber) {
      throw new NotFoundError('Phone number not found')
    }

    const workspaceUser = await db.WorkspaceUser.findOne({
      where: { workspace_id: phoneNumber.workspace_id, user_id: userId }
    })

    if (!workspaceUser && phoneNumber.workspace.user_id !== userId) {
      throw new UnauthorizedError(
        'You do not have permission to update this phone number'
      )
    }

    if (updateData.linked_agent_id) {
      const agent = await AIAgent.findByPk(updateData.linked_agent_id)
      if (!agent) {
        throw new NotFoundError('Linked agent not found')
      }
      if (agent.workspace_id !== phoneNumber.workspace_id) {
        throw new BadRequestError(
          'Linked agent must belong to the same workspace'
        )
      }
    }

    const updatedPhone = await phoneNumberRepo.updatePhoneNumber(
      phoneId,
      updateData
    )

    return {
      id: updatedPhone.id,
      workspace_id: updatedPhone.workspace_id,
      phone_number: updatedPhone.phone_number,
      friendly_label: updatedPhone.friendly_label,
      provider: updatedPhone.provider,
      region_country: updatedPhone.region_country,
      linked_agent_id: updatedPhone.linked_agent_id,
      is_active: updatedPhone.is_active,
      updated_at: updatedPhone.updated_at
    }
  }

  async deletePhoneNumber(phoneId, userId) {
    const phoneNumber = await phoneNumberRepo.getPhoneNumberById(phoneId)
    if (!phoneNumber) {
      throw new NotFoundError('Phone number not found')
    }

    const workspaceUser = await db.WorkspaceUser.findOne({
      where: { workspace_id: phoneNumber.workspace_id, user_id: userId }
    })

    if (!workspaceUser && phoneNumber.workspace.user_id !== userId) {
      throw new UnauthorizedError(
        'You do not have permission to delete this phone number'
      )
    }

    await phoneNumberRepo.deletePhoneNumber(phoneId)

    return {
      id: phoneId,
      message: 'Phone number deleted successfully'
    }
  }
}

module.exports = new PhoneNumberService()
