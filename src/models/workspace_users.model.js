const { DataTypes } = require('sequelize')

module.exports = (sequelize) => {
  const WorkspaceUser = sequelize.define(
    'workspace_user',
    {
      workspace_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false
      },
      user_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false
      },
      joined_date_time: {
        type: DataTypes.DATE,
        allowNull: false
      }
    },
    {
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    }
  )

  return WorkspaceUser
}
