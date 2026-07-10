const { DataTypes } = require('sequelize')

module.exports = (sequelize) => {
  const UserInviteHistory = sequelize.define(
    'user_invite_history',
    {
      invite_id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
        allowNull: false
      },
      workspace_id: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      invited_by_user_id: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      invitee_email: {
        type: DataTypes.STRING(256),
        allowNull: false
      },
      status: {
        type: DataTypes.STRING(50),
        allowNull: false,
        defaultValue: 'pending'
      },
      sent_date_time: {
        type: DataTypes.DATE,
        allowNull: false
      },
      responded_date_time: {
        type: DataTypes.DATE,
        allowNull: true
      }
    },
    {
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    }
  )

  return UserInviteHistory
}
