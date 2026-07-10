const { sequelize } = require('./connection')
const UserRole = require('./user_roles.model')(sequelize)
const User = require('./users.model')(sequelize)
const AccessToken = require('./access_tokens.model')(sequelize)
const RefreshToken = require('./refresh_tokens.model')(sequelize)
const Workspace = require('./workspaces.model')(sequelize)
const WorkspaceUser = require('./workspace_users.model')(sequelize)
const UserInviteHistory = require('./user_invite_histories.model')(sequelize)
const AIAgent = require('./ai_agents.model')(sequelize)
const AIAgentTool = require('./ai_agent_tools.model')(sequelize)
const AIAgentKnowledge = require('./ai_agent_knowledge.model')(sequelize)
const ContactGroup = require('./contact_groups.model')(sequelize)
const Contact = require('./contacts.model')(sequelize)
const PhoneNumber = require('./phone_numbers.model')(sequelize)
const HumanTransfer = require('./human_transfers.model')(sequelize)

// User → UserRole (many-to-one)
User.belongsTo(UserRole, {
  foreignKey: 'role_id',
  as: 'role'
})

UserRole.hasMany(User, {
  foreignKey: 'role_id',
  as: 'users'
})

//User ← AccessToken (one-to-many)
User.hasMany(AccessToken, {
  foreignKey: 'user_id',
  as: 'access_tokens'
})

AccessToken.belongsTo(User, {
  foreignKey: 'user_id',
  as: 'user'
})

//User ← RefreshToken (one-to-many)
User.hasMany(RefreshToken, {
  foreignKey: 'user_id',
  as: 'refresh_tokens'
})

RefreshToken.belongsTo(User, {
  foreignKey: 'user_id',
  as: 'user'
})

// User ← Workspace (one-to-many)
User.hasMany(Workspace, {
  foreignKey: 'user_id',
  as: 'workspaces'
})

Workspace.belongsTo(User, {
  foreignKey: 'user_id',
  as: 'user'
})

// WorkspaceUser relationships (composite key: workspace_id + user_id)
Workspace.hasMany(WorkspaceUser, {
  foreignKey: 'workspace_id',
  as: 'workspace_users'
})

WorkspaceUser.belongsTo(Workspace, {
  foreignKey: 'workspace_id',
  as: 'workspace'
})

User.hasMany(WorkspaceUser, {
  foreignKey: 'user_id',
  as: 'workspace_users'
})

WorkspaceUser.belongsTo(User, {
  foreignKey: 'user_id',
  as: 'user'
})

// UserInviteHistory relationships
Workspace.hasMany(UserInviteHistory, {
  foreignKey: 'workspace_id',
  as: 'invite_histories'
})

UserInviteHistory.belongsTo(Workspace, {
  foreignKey: 'workspace_id',
  as: 'workspace'
})

User.hasMany(UserInviteHistory, {
  foreignKey: 'invited_by_user_id',
  as: 'sent_invites'
})

UserInviteHistory.belongsTo(User, {
  foreignKey: 'invited_by_user_id',
  as: 'invited_by_user'
})

// AIAgent relationships
Workspace.hasMany(AIAgent, {
  foreignKey: 'workspace_id',
  as: 'ai_agents'
})

AIAgent.belongsTo(Workspace, {
  foreignKey: 'workspace_id',
  as: 'workspace'
})

User.hasMany(AIAgent, {
  foreignKey: 'created_by',
  as: 'created_agents'
})

AIAgent.belongsTo(User, {
  foreignKey: 'created_by',
  as: 'creator'
})

// AIAgentTool relationships
AIAgent.hasMany(AIAgentTool, {
  foreignKey: 'agent_id',
  as: 'tools'
})

AIAgentTool.belongsTo(AIAgent, {
  foreignKey: 'agent_id',
  as: 'agent'
})

// AIAgentKnowledge relationships
AIAgent.hasMany(AIAgentKnowledge, {
  foreignKey: 'agent_id',
  as: 'knowledge_base'
})

AIAgentKnowledge.belongsTo(AIAgent, {
  foreignKey: 'agent_id',
  as: 'agent'
})

// ContactGroup relationships
Workspace.hasMany(ContactGroup, {
  foreignKey: 'workspace_id',
  as: 'contact_groups'
})

ContactGroup.belongsTo(Workspace, {
  foreignKey: 'workspace_id',
  as: 'workspace'
})

// Contact relationships
ContactGroup.hasMany(Contact, {
  foreignKey: 'group_id',
  as: 'contacts'
})

Contact.belongsTo(ContactGroup, {
  foreignKey: 'group_id',
  as: 'group'
})

// PhoneNumber relationships
Workspace.hasMany(PhoneNumber, {
  foreignKey: 'workspace_id',
  as: 'phone_numbers'
})

PhoneNumber.belongsTo(Workspace, {
  foreignKey: 'workspace_id',
  as: 'workspace'
})

AIAgent.hasMany(PhoneNumber, {
  foreignKey: 'linked_agent_id',
  as: 'phone_numbers'
})

PhoneNumber.belongsTo(AIAgent, {
  foreignKey: 'linked_agent_id',
  as: 'linked_agent'
})

// HumanTransfer relationships
Workspace.hasMany(HumanTransfer, {
  foreignKey: 'workspace_id',
  as: 'human_transfers'
})

HumanTransfer.belongsTo(Workspace, {
  foreignKey: 'workspace_id',
  as: 'workspace'
})

AIAgentTool.belongsTo(HumanTransfer, {
  foreignKey: 'human_transfer_id',
  as: 'human_transfer'
})

HumanTransfer.hasMany(AIAgentTool, {
  foreignKey: 'human_transfer_id',
  as: 'tools'
})

module.exports = {
  sequelize,
  UserRole,
  User,
  AccessToken,
  RefreshToken,
  Workspace,
  WorkspaceUser,
  UserInviteHistory,
  AIAgent,
  AIAgentTool,
  AIAgentKnowledge,
  ContactGroup,
  Contact,
  PhoneNumber,
  HumanTransfer
}
