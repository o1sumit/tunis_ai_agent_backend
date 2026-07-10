const db = require('../models/index')

const AIAgent = db.AIAgent
const Workspace = db.Workspace
const User = db.User

class AgentRepository {
  async createAgent(agentData) {
    return await AIAgent.create(agentData)
  }

  async getAgentById(agentId) {
    return await AIAgent.findByPk(agentId, {
      include: [
        {
          model: Workspace,
          as: 'workspace',
          attributes: ['id', 'name', 'user_id']
        },
        {
          model: User,
          as: 'creator',
          attributes: ['id', 'name', 'email']
        }
      ]
    })
  }

  async getAgentsByWorkspace(workspaceId) {
    return await AIAgent.findAll({
      where: { workspace_id: workspaceId },
      include: [
        {
          model: User,
          as: 'creator',
          attributes: ['id', 'name', 'email']
        }
      ],
      order: [['created_at', 'DESC']]
    })
  }

  async updateAgent(agentId, updateData) {
    const agent = await AIAgent.update(updateData, {
      where: { id: agentId },
      returning: true
    })
    return agent[1][0]
  }

  async deleteAgent(agentId) {
    return await AIAgent.destroy({
      where: { id: agentId }
    })
  }
}

module.exports = new AgentRepository()
