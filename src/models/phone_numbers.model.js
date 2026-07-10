const { DataTypes } = require('sequelize')

module.exports = (sequelize) => {
  const PhoneNumber = sequelize.define(
    'phone_number',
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
      phone_number: {
        type: DataTypes.STRING(20),
        allowNull: false,
        unique: 'true'
      },
      friendly_label: {
        type: DataTypes.STRING(255),
        allowNull: true
        // comment: 'e.g., Primary Support Line'
      },
      provider: {
        type: DataTypes.ENUM('twilio', 'vapi', 'telnyx'),
        allowNull: false
        // comment: 'Telecom provider'
      },
      region_country: {
        type: DataTypes.STRING(100),
        allowNull: true
        // comment: 'e.g., United States, United Kingdom'
      },
      linked_agent_id: {
        type: DataTypes.INTEGER,
        allowNull: true
        // comment: 'Default AI agent linked to this number'
      },
      is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
      },
      provider_credentials: {
        type: DataTypes.JSON,
        allowNull: false
        // comment: 'Provider-specific credentials stored as JSON'
      }
    },
    {
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    }
  )

  return PhoneNumber
}
