const db = require('../models/index')

const ContactGroup = db.ContactGroup
const Workspace = db.Workspace

class ContactGroupRepository {
  async createGroup(groupData) {
    return await ContactGroup.create(groupData)
  }

  async getGroupById(groupId) {
    return await ContactGroup.findByPk(groupId, {
      include: [
        {
          model: Workspace,
          as: 'workspace',
          attributes: ['id', 'name']
        }
      ]
    })
  }

  async getGroupsByWorkspace(workspaceId) {
    return await ContactGroup.findAll({
      where: { workspace_id: workspaceId },
      order: [['created_at', 'DESC']]
    })
  }

  async updateGroup(groupId, updateData) {
    const group = await ContactGroup.update(updateData, {
      where: { id: groupId },
      returning: true
    })
    return group[1][0]
  }

  async deleteGroup(groupId) {
    return await ContactGroup.destroy({
      where: { id: groupId }
    })
  }

  async updateContactCount(groupId, count) {
    return await ContactGroup.update(
      { contact_count: count },
      { where: { id: groupId } }
    )
  }
}

module.exports = new ContactGroupRepository()
