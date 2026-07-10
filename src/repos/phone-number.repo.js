const db = require('../models/index')

const PhoneNumber = db.PhoneNumber
const Workspace = db.Workspace
const AIAgent = db.AIAgent

class PhoneNumberRepository {
  async createPhoneNumber(phoneData) {
    return await PhoneNumber.create(phoneData)
  }

  async getPhoneNumberById(phoneId) {
    return await PhoneNumber.findByPk(phoneId, {
      include: [
        {
          model: Workspace,
          as: 'workspace',
          attributes: ['id', 'name']
        },
        {
          model: AIAgent,
          as: 'linked_agent',
          attributes: ['id', 'name', 'workspace_id']
        }
      ]
    })
  }

  async getPhoneNumbersByWorkspace(workspaceId) {
    return await PhoneNumber.findAll({
      where: { workspace_id: workspaceId },
      include: [
        {
          model: AIAgent,
          as: 'linked_agent',
          attributes: ['id', 'name']
        }
      ],
      order: [['created_at', 'DESC']]
    })
  }

  async getPhoneNumberByNumber(phoneNumber) {
    return await PhoneNumber.findOne({
      where: { phone_number: phoneNumber }
    })
  }

  async updatePhoneNumber(phoneId, updateData) {
    const phoneNumber = await PhoneNumber.update(updateData, {
      where: { id: phoneId },
      returning: true
    })
    return phoneNumber[1][0]
  }

  async deletePhoneNumber(phoneId) {
    return await PhoneNumber.destroy({
      where: { id: phoneId }
    })
  }
}

module.exports = new PhoneNumberRepository()
