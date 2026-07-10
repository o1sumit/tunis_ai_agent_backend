const { DataTypes } = require('sequelize')

module.exports = (sequelize) => {
  const User = sequelize.define(
    'user',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      name: {
        type: DataTypes.STRING(255),
        allowNull: false
      },
      email: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: 'true'
      },
      password: {
        type: DataTypes.STRING(100),
        allowNull: false
      },
      status: {
        type: DataTypes.INTEGER,
        allowNull: true
      },
      role_id: {
        type: DataTypes.INTEGER,
        allowNull: true
      },
      profile_pic: {
        type: DataTypes.STRING,
        allowNull: true
      },
      contact_number: {
        type: DataTypes.STRING,
        allowNull: true
      },
      country: {
        type: DataTypes.STRING,
        allowNull: true
      },
      language: {
        type: DataTypes.STRING,
        allowNull: true
      },
      salt: {
        type: DataTypes.STRING,
        allowNull: false
      },
      api_key: {
        type: DataTypes.STRING,
        allowNull: true
      },
      is_tool: {
        type: DataTypes.BOOLEAN,
        allowNull: true
      },
      credits_allowed: {
        type: DataTypes.INTEGER,
        allowNull: true
      },
      credits_used: {
        type: DataTypes.INTEGER,
        allowNull: true
      },
      company_name: {
        type: DataTypes.STRING,
        allowNull: false
      }
    },
    {
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    }
  )
  return User
}
