const { DataTypes } = require('sequelize')

module.exports = (sequelize) => {
  const AIAgent = sequelize.define(
    'ai_agent',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      workspace_id: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      name: {
        type: DataTypes.STRING(255),
        allowNull: false
      },
      template: {
        type: DataTypes.STRING(100),
        allowNull: true
      },
      voice: {
        type: DataTypes.STRING(100),
        allowNull: false
      },
      language: {
        type: DataTypes.STRING(50),
        allowNull: true
      },
      speaking_speed: {
        type: DataTypes.DECIMAL(3, 1),
        allowNull: true,
        defaultValue: 1.0
      },
      opening_greeting: {
        type: DataTypes.TEXT,
        allowNull: true
      },
      system_prompt: {
        type: DataTypes.TEXT,
        allowNull: true
      },
      end_call_prompt: {
        type: DataTypes.TEXT,
        allowNull: true
      },
      max_call_duration: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 8
      },
      allow_interruptions: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
      },
      status: {
        type: DataTypes.STRING(50),
        allowNull: false,
        defaultValue: 'draft'
      },
      vapi_agent_id: {
        type: DataTypes.STRING(255),
        allowNull: true
      },
      created_by: {
        type: DataTypes.INTEGER,
        allowNull: false
      }
    },
    {
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    }
  )

  return AIAgent
}
