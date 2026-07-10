const agentRepo = require('../repos/agent.repo')
const {
  NotFoundError,
  BadRequestError,
  UnauthorizedError
} = require('../common/error-exceptions')
const db = require('../models/index')

const Workspace = db.Workspace

class AgentService {
  async createAgent(data, userId) {
    const { workspace_id, name, voice } = data

    const workspace = await Workspace.findByPk(workspace_id)
    if (!workspace) {
      throw new NotFoundError('Workspace not found')
    }

    const workspaceUser = await db.WorkspaceUser.findOne({
      where: { workspace_id, user_id: userId }
    })

    if (!workspaceUser && workspace.user_id !== userId) {
      throw new UnauthorizedError(
        'You do not have permission to create agents in this workspace'
      )
    }

    if (!name || !voice) {
      throw new BadRequestError('Name and voice are required')
    }

    const agent = await agentRepo.createAgent({
      ...data,
      created_by: userId,
      status: 'draft'
    })

    return {
      id: agent.id,
      workspace_id: agent.workspace_id,
      name: agent.name,
      voice: agent.voice,
      status: agent.status,
      created_at: agent.created_at
    }
  }

  async getAgent(agentId, userId) {
    const agent = await agentRepo.getAgentById(agentId)
    if (!agent) {
      throw new NotFoundError('Agent not found')
    }

    const workspaceUser = await db.WorkspaceUser.findOne({
      where: { workspace_id: agent.workspace_id, user_id: userId }
    })

    if (!workspaceUser && agent.workspace.user_id !== userId) {
      throw new UnauthorizedError(
        'You do not have permission to view this agent'
      )
    }

    return {
      id: agent.id,
      workspace_id: agent.workspace_id,
      name: agent.name,
      template: agent.template,
      voice: agent.voice,
      language: agent.language,
      speaking_speed: agent.speaking_speed,
      opening_greeting: agent.opening_greeting,
      system_prompt: agent.system_prompt,
      end_call_prompt: agent.end_call_prompt,
      max_call_duration: agent.max_call_duration,
      allow_interruptions: agent.allow_interruptions,
      status: agent.status,
      vapi_agent_id: agent.vapi_agent_id,
      created_by: agent.created_by,
      created_at: agent.created_at,
      updated_at: agent.updated_at
    }
  }

  async listAgents(workspaceId, userId) {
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
        'You do not have permission to view agents in this workspace'
      )
    }

    const agents = await agentRepo.getAgentsByWorkspace(workspaceId)

    return agents.map((agent) => ({
      id: agent.id,
      workspace_id: agent.workspace_id,
      name: agent.name,
      template: agent.template,
      voice: agent.voice,
      status: agent.status,
      created_at: agent.created_at
    }))
  }

  async updateAgent(agentId, updateData, userId) {
    const agent = await agentRepo.getAgentById(agentId)
    if (!agent) {
      throw new NotFoundError('Agent not found')
    }

    const workspaceUser = await db.WorkspaceUser.findOne({
      where: { workspace_id: agent.workspace_id, user_id: userId }
    })

    if (!workspaceUser && agent.created_by !== userId) {
      throw new UnauthorizedError(
        'You do not have permission to update this agent'
      )
    }

    const updatedAgent = await agentRepo.updateAgent(agentId, updateData)

    return {
      id: updatedAgent.id,
      workspace_id: updatedAgent.workspace_id,
      name: updatedAgent.name,
      voice: updatedAgent.voice,
      status: updatedAgent.status,
      updated_at: updatedAgent.updated_at
    }
  }

  async deleteAgent(agentId, userId) {
    const agent = await agentRepo.getAgentById(agentId)
    if (!agent) {
      throw new NotFoundError('Agent not found')
    }

    if (agent.created_by !== userId) {
      throw new UnauthorizedError(
        'You do not have permission to delete this agent'
      )
    }

    await agentRepo.deleteAgent(agentId)

    return {
      id: agentId,
      message: 'Agent deleted successfully'
    }
  }

  async addAgentKnowledge(
    agentId,
    documentFiles,
    websitesString,
    tools,
    userId
  ) {
    const agent = await agentRepo.getAgentById(agentId)
    if (!agent) {
      throw new NotFoundError('Agent not found')
    }

    const workspaceUser = await db.WorkspaceUser.findOne({
      where: { workspace_id: agent.workspace_id, user_id: userId }
    })

    if (!workspaceUser && agent.created_by !== userId) {
      throw new UnauthorizedError(
        'You do not have permission to add knowledge to this agent'
      )
    }

    const AIAgentKnowledge = db.AIAgentKnowledge
    const AIAgentTool = db.AIAgentTool
    const HumanTransfer = db.HumanTransfer

    const createdKnowledge = []

    if (documentFiles && documentFiles.length > 0) {
      for (const file of documentFiles) {
        const knowledge = await AIAgentKnowledge.create({
          agent_id: agentId,
          type: 'document',
          name: file.originalname,
          url: `/uploads/knowledge-documents/${file.filename}`,
          metadata: {
            size: file.size,
            mimetype: file.mimetype,
            uploadedAt: new Date().toISOString()
          }
        })
        createdKnowledge.push(knowledge)
      }
    }

    if (websitesString && websitesString.trim() !== '') {
      const websites = websitesString
        .split(',')
        .map((url) => url.trim())
        .filter((url) => url.length > 0)

      for (const websiteUrl of websites) {
        const knowledge = await AIAgentKnowledge.create({
          agent_id: agentId,
          type: 'website',
          name: websiteUrl,
          url: websiteUrl,
          metadata: {
            indexed: false,
            addedAt: new Date().toISOString()
          }
        })
        createdKnowledge.push(knowledge)
      }
    }

    const createdTools = []

    if (tools && Array.isArray(tools) && tools.length > 0) {
      for (const toolData of tools) {
        if (
          toolData.tool_type === 'TransferToHuman' &&
          toolData.human_transfer_id
        ) {
          const humanTransfer = await HumanTransfer.findByPk(
            toolData.human_transfer_id
          )
          if (!humanTransfer) {
            throw new NotFoundError(
              `Human transfer with id ${toolData.human_transfer_id} not found`
            )
          }

          if (humanTransfer.workspace_id !== agent.workspace_id) {
            throw new BadRequestError(
              'Human transfer does not belong to this workspace'
            )
          }
        }

        const tool = await AIAgentTool.create({
          agent_id: agentId,
          tool_type: toolData.tool_type,
          is_enabled: toolData.is_enabled || false,
          vapi_tool_id: toolData.vapi_tool_id || null,
          url: toolData.url || null,
          secret_key: toolData.secret_key || null,
          api_key: toolData.api_key || null,
          headers: toolData.headers || null,
          config_payload: toolData.config_payload || null,
          human_transfer_id: toolData.human_transfer_id || null
        })
        createdTools.push(tool)
      }
    }

    return {
      agent_id: agentId,
      knowledge_added: createdKnowledge.length,
      tools_added: createdTools.length,
      message: 'Agent knowledge and tools added successfully'
    }
  }
}

module.exports = new AgentService()
