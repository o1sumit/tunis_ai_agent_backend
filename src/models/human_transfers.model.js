const { DataTypes } = require('sequelize')

module.exports = (sequelize) => {
  const HumanTransfer = sequelize.define(
    'human_transfer',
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
      agent_name: {
        type: DataTypes.STRING(255),
        allowNull: false
      },
      phone_number: {
        type: DataTypes.STRING(20),
        allowNull: false
      },
      label_role: {
        type: DataTypes.STRING(255),
        allowNull: true
      },
      is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
      }
    },
    {
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    }
  )

  return HumanTransfer
}
