const agentService = require('../services/agent.service')
const { SuccessResponceHandle } = require('../common/helper')

class AgentController {
  async createAgent(req, res) {
    const result = await agentService.createAgent(req.body, req.userId)
    return res
      .status(201)
      .send(SuccessResponceHandle(201, 'Agent created successfully', result))
  }

  async getAgent(req, res) {
    const result = await agentService.getAgent(
      parseInt(req.params.id),
      req.userId
    )
    return res
      .status(200)
      .send(SuccessResponceHandle(200, 'Agent retrieved successfully', result))
  }

  async listAgents(req, res) {
    const result = await agentService.listAgents(
      parseInt(req.query.workspace_id),
      req.userId
    )
    return res
      .status(200)
      .send(SuccessResponceHandle(200, 'Agents retrieved successfully', result))
  }

  async updateAgent(req, res) {
    const result = await agentService.updateAgent(
      parseInt(req.params.id),
      req.body,
      req.userId
    )
    return res
      .status(200)
      .send(SuccessResponceHandle(200, 'Agent updated successfully', result))
  }

  async deleteAgent(req, res) {
    const result = await agentService.deleteAgent(
      parseInt(req.params.id),
      req.userId
    )
    return res
      .status(200)
      .send(SuccessResponceHandle(200, 'Agent deleted successfully', result))
  }

  async addAgentKnowledge(req, res) {
    const agentId = parseInt(req.params.id)
    const documentFiles = req.files || []
    const websitesString = req.body.websites || ''
    const tools = req.body.tools ? JSON.parse(req.body.tools) : []

    const result = await agentService.addAgentKnowledge(
      agentId,
      documentFiles,
      websitesString,
      tools,
      req.userId
    )
    return res
      .status(201)
      .send(
        SuccessResponceHandle(201, 'Agent knowledge added successfully', result)
      )
  }
}

module.exports = new AgentController()
