const contactRepo = require('../repos/contact.repo')
const contactGroupRepo = require('../repos/contact-group.repo')
const csvParser = require('../utils/csv-parser')
const {
  NotFoundException,
  BadRequestException,
  UnauthorizedException
} = require('../common/error-exceptions')
const db = require('../models/index')
const { Op } = require('sequelize')

const Workspace = db.Workspace
const ContactGroup = db.ContactGroup
const Contact = db.Contact

class ContactService {
  async createContact(data, userId) {
    const { group_id, name } = data

    const group = await contactGroupRepo.getGroupById(group_id)
    if (!group) {
      throw new NotFoundException('Group not found')
    }

    const workspaceUser = await db.WorkspaceUser.findOne({
      where: { workspace_id: group.workspace_id, user_id: userId }
    })

    if (!workspaceUser && group.workspace.user_id !== userId) {
      throw new UnauthorizedException(
        'You do not have permission to add contacts to this group'
      )
    }

    const emailExist = await Contact.findOne({
      where: { email: data.email, group_id }
    })
    if (emailExist) {
      throw new BadRequestException('email already exist in this group')
    }

    const phoneNumberExist = await Contact.findOne({
      where: {
        phone_number: data.phone_number,
        group_id
      }
    })
    if (phoneNumberExist) {
      throw new BadRequestException('Phone number already exist in this group')
    }

    const contact = await contactRepo.createContact(data)

    const contactCount = await contactRepo.countContactsByGroup(group_id)
    await contactGroupRepo.updateContactCount(group_id, contactCount)

    return {
      id: contact.id,
      group_id: contact.group_id,
      name: contact.name,
      phone_number: contact.phone_number,
      email: contact.email,
      notes: contact.notes,
      is_active: contact.is_active,
      created_at: contact.created_at
    }
  }

  async getContact(contactId, userId) {
    const contact = await contactRepo.getContactById(contactId)
    if (!contact) {
      throw new NotFoundException('Contact not found')
    }

    const group = await contactGroupRepo.getGroupById(contact.group_id)

    const workspaceUser = await db.WorkspaceUser.findOne({
      where: { workspace_id: group.workspace_id, user_id: userId }
    })

    if (!workspaceUser && group.workspace.user_id !== userId) {
      throw new UnauthorizedException(
        'You do not have permission to view this contact'
      )
    }

    return {
      id: contact.id,
      group_id: contact.group_id,
      name: contact.name,
      phone_number: contact.phone_number,
      email: contact.email,
      notes: contact.notes,
      is_active: contact.is_active,
      created_at: contact.created_at,
      updated_at: contact.updated_at
    }
  }

  async listContacts(groupId, userId) {
    if (!groupId) {
      throw new BadRequestException('group_id query parameter is required')
    }

    const group = await contactGroupRepo.getGroupById(groupId)
    if (!group) {
      throw new NotFoundException('Group not found')
    }

    const workspaceUser = await db.WorkspaceUser.findOne({
      where: { workspace_id: group.workspace_id, user_id: userId }
    })

    if (!workspaceUser && group.workspace.user_id !== userId) {
      throw new UnauthorizedException(
        'You do not have permission to view contacts in this group'
      )
    }

    const contacts = await contactRepo.getContactsByGroup(groupId)

    return {
      contacts: contacts.map((contact) => ({
        id: contact.id,
        group_id: contact.group_id,
        name: contact.name,
        phone_number: contact.phone_number,
        email: contact.email,
        notes: contact.notes,
        is_active: contact.is_active,
        created_at: contact.created_at
      }))
    }
  }

  async updateContact(contactId, updateData, userId) {
    const contact = await contactRepo.getContactById(contactId)
    if (!contact) {
      throw new NotFoundException('Contact not found')
    }

    const group = await contactGroupRepo.getGroupById(contact.group_id)

    const workspaceUser = await db.WorkspaceUser.findOne({
      where: { workspace_id: group.workspace_id, user_id: userId }
    })

    if (!workspaceUser && group.workspace.user_id !== userId) {
      throw new UnauthorizedException(
        'You do not have permission to update this contact'
      )
    }

    if (updateData?.email) {
      const emailExist = await Contact.findOne({
        where: {
          email: updateData.email,
          group_id: contact.group_id,
          id: {
            [Op.ne]: contactId
          }
        }
      })
      if (emailExist) {
        throw new BadRequestException('email already exist in this group')
      }
    }

    if (updateData?.phone_number) {
      const phoneNumberExist = await Contact.findOne({
        where: {
          phone_number: updateData.phone_number,
          group_id: contact.group_id,
          id: {
            [Op.ne]: contactId
          }
        }
      })
      if (phoneNumberExist) {
        throw new BadRequestException(
          'Phone number already exist in this group'
        )
      }
    }

    const updatedContact = await contactRepo.updateContact(
      contactId,
      updateData
    )

    return {
      id: updatedContact.id,
      group_id: updatedContact.group_id,
      name: updatedContact.name,
      phone_number: updatedContact.phone_number,
      email: updatedContact.email,
      notes: updatedContact.notes,
      is_active: updatedContact.is_active,
      updated_at: updatedContact.updated_at
    }
  }

  async deleteContact(contactId, userId) {
    const contact = await contactRepo.getContactById(contactId)
    if (!contact) {
      throw new NotFoundException('Contact not found')
    }

    const group = await contactGroupRepo.getGroupById(contact.group_id)

    const workspaceUser = await db.WorkspaceUser.findOne({
      where: { workspace_id: group.workspace_id, user_id: userId }
    })

    if (!workspaceUser && group.workspace.user_id !== userId) {
      throw new UnauthorizedException(
        'You do not have permission to delete this contact'
      )
    }

    await contactRepo.deleteContact(contactId)

    const contactCount = await contactRepo.countContactsByGroup(
      contact.group_id
    )
    await contactGroupRepo.updateContactCount(contact.group_id, contactCount)

    return {
      id: contactId,
      message: 'Contact deleted successfully'
    }
  }

  async bulkImportContacts(groupId, contacts, userId) {
    const group = await contactGroupRepo.getGroupById(groupId)
    if (!group) {
      throw new NotFoundException('Group not found')
    }

    const workspaceUser = await db.WorkspaceUser.findOne({
      where: { workspace_id: group.workspace_id, user_id: userId }
    })

    if (!workspaceUser && group.workspace.user_id !== userId) {
      throw new UnauthorizedException(
        'You do not have permission to import contacts to this group'
      )
    }

    const contactsWithGroupId = contacts.map((contact) => ({
      ...contact,
      group_id: groupId
    }))

    await contactRepo.bulkCreateContacts(contactsWithGroupId)

    const contactCount = await contactRepo.countContactsByGroup(groupId)
    await contactGroupRepo.updateContactCount(groupId, contactCount)

    return {
      message: 'Contacts imported successfully',
      count: contacts.length,
      group_id: groupId
    }
  }

  async searchContact(groupId, search, userId) {
    if (!groupId) {
      throw new BadRequestException('group_id query parameter is required')
    }

    const group = await contactGroupRepo.getGroupById(groupId)
    if (!group) {
      throw new NotFoundException('Group not found')
    }

    const workspaceUser = await db.WorkspaceUser.findOne({
      where: { workspace_id: group.workspace_id, user_id: userId }
    })

    if (!workspaceUser && group.workspace.user_id !== userId) {
      throw new UnauthorizedException(
        'You do not have permission to view contacts in this group'
      )
    }
    if (!search) {
      const contacts = await contactRepo.getContactsByGroup(groupId)

      return {
        contacts: contacts.map((contact) => ({
          id: contact.id,
          group_id: contact.group_id,
          name: contact.name,
          phone_number: contact.phone_number,
          email: contact.email,
          notes: contact.notes,
          is_active: contact.is_active,
          created_at: contact.created_at
        }))
      }
    }

    const contacts = await contactRepo.searchContactInGroup(search, groupId)

    return {
      contacts: contacts.map((contact) => ({
        id: contact.id,
        group_id: contact.group_id,
        name: contact.name,
        phone_number: contact.phone_number,
        email: contact.email,
        notes: contact.notes,
        is_active: contact.is_active,
        created_at: contact.created_at
      }))
    }
  }

  async importContactsFromCSV(data, userId) {
    const {
      workspace_id,
      csv_data,
      csv_text,
      import_destination,
      group_name,
      existing_group_id
    } = data

    const workspace = await Workspace.findByPk(workspace_id)
    if (!workspace) {
      throw new NotFoundError('Workspace not found')
    }

    const workspaceUser = await db.WorkspaceUser.findOne({
      where: { workspace_id, user_id: userId }
    })

    if (!workspaceUser && workspace.user_id !== userId) {
      throw new UnauthorizedException(
        'You do not have permission to import contacts to this workspace'
      )
    }

    let parsedRows = []

    if (csv_data) {
      parsedRows = await csvParser.parseCSVBuffer(csv_data)
    } else if (csv_text) {
      parsedRows = await csvParser.parseCSVText(csv_text)
    } else {
      throw new BadRequestException('Either csv_data or csv_text is required')
    }

    const contacts = csvParser.validateAndTransformContacts(parsedRows)

    let groupId

    if (import_destination === 'new') {
      if (!group_name || group_name.trim() === '') {
        throw new BadRequestException(
          'Group name is required for new group creation'
        )
      }

      const newGroup = await contactGroupRepo.createGroup({
        workspace_id,
        name: group_name.trim(),
        is_active: true,
        contact_count: 0
      })

      groupId = newGroup.id
    } else if (import_destination === 'existing') {
      if (!existing_group_id) {
        throw new BadRequestException('existing_group_id is required')
      }

      const group = await contactGroupRepo.getGroupById(existing_group_id)
      if (!group) {
        throw new NotFoundError('Target group not found')
      }

      if (group.workspace_id !== workspace_id) {
        throw new BadRequestException('Group does not belong to this workspace')
      }

      groupId = existing_group_id
    } else {
      throw new BadRequestException(
        'import_destination must be either "new" or "existing"'
      )
    }

    const contactsWithGroupId = contacts.map((contact) => ({
      ...contact,
      group_id: groupId
    }))

    await contactRepo.bulkCreateContacts(contactsWithGroupId)

    const contactCount = await contactRepo.countContactsByGroup(groupId)
    await contactGroupRepo.updateContactCount(groupId, contactCount)

    return {
      message: 'Contacts imported successfully',
      count: contacts.length,
      group_id: groupId,
      group_name: import_destination === 'new' ? group_name : null
    }
  }
}

module.exports = new ContactService()
