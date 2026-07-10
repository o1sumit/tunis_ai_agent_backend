const db = require('../models/index')

const HumanTransfer = db.HumanTransfer
const Workspace = db.Workspace

class HumanTransferRepository {
  async createTransfer(transferData) {
    return await HumanTransfer.create(transferData)
  }

  async getTransferById(transferId) {
    return await HumanTransfer.findByPk(transferId, {
      include: [
        {
          model: Workspace,
          as: 'workspace',
          attributes: ['id', 'name']
        }
      ]
    })
  }

  async getTransfersByWorkspace(workspaceId) {
    return await HumanTransfer.findAll({
      where: { workspace_id: workspaceId },
      order: [['created_at', 'DESC']]
    })
  }

  async updateTransfer(transferId, updateData) {
    const transfer = await HumanTransfer.update(updateData, {
      where: { id: transferId },
      returning: true
    })
    return transfer[1][0]
  }

  async deleteTransfer(transferId) {
    return await HumanTransfer.destroy({
      where: { id: transferId }
    })
  }
}

module.exports = new HumanTransferRepository()
