const { Op } = require('sequelize')
const db = require('../models/index')

const Contact = db.Contact
const ContactGroup = db.ContactGroup

class ContactRepository {
  async createContact(contactData) {
    return await Contact.create(contactData)
  }

  async getContactById(contactId) {
    return await Contact.findByPk(contactId, {
      include: [
        {
          model: ContactGroup,
          as: 'group',
          attributes: ['id', 'name']
        }
      ]
    })
  }

  async getContactsByGroup(groupId) {
    return await Contact.findAll({
      where: { group_id: groupId },
      order: [['created_at', 'DESC']]
    })
  }

  async updateContact(contactId, updateData) {
    const contact = await Contact.update(updateData, {
      where: { id: contactId },
      returning: true
    })
    return contact[1][0]
  }

  async deleteContact(contactId) {
    return await Contact.destroy({
      where: { id: contactId }
    })
  }

  async bulkCreateContacts(contacts) {
    return await Contact.bulkCreate(contacts)
  }

  async countContactsByGroup(groupId) {
    return await Contact.count({
      where: { group_id: groupId }
    })
  }

  async searchContactInGroup(search, groupId) {
    return await Contact.findAll({
      where: {
        [Op.or]: [
          {
            email: {
              [Op.iLike]: search
            }
          },
          {
            phone_number: {
              [Op.iLike]: search
            }
          },
          {
            name: {
              [Op.iLike]: search
            }
          }
        ],
        group_id: groupId
      },
      order: [['created_at', 'DESC']]
    })
  }
}

module.exports = new ContactRepository()
