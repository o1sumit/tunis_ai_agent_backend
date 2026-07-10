const { DataTypes } = require('sequelize')

module.exports = (sequelize) => {
  const AIAgentTool = sequelize.define(
    'ai_agent_tool',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      agent_id: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      tool_type: {
        type: DataTypes.STRING(100),
        allowNull: false,
        comment: 'e.g., TransferToHuman, ScheduleMeeting, UpdateCRM, SendEmail'
      },
      is_enabled: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
      },
      vapi_tool_id: {
        type: DataTypes.STRING(255),
        allowNull: true
      },
      url: {
        type: DataTypes.TEXT,
        allowNull: true
      },
      secret_key: {
        type: DataTypes.TEXT,
        allowNull: true
      },
      api_key: {
        type: DataTypes.TEXT,
        allowNull: true
      },
      headers: {
        type: DataTypes.JSON,
        allowNull: true,
        comment: 'HTTP headers for webhook/API'
      },
      config_payload: {
        type: DataTypes.JSON,
        allowNull: true,
        comment: 'Tool-specific configuration parameters'
      },
      human_transfer_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: 'FK to HumanTransfer when tool_type is TransferToHuman'
      }
    },
    {
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    }
  )

  return AIAgentTool
}
