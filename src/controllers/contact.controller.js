const contactService = require('../services/contact.service')
const { SuccessResponceHandle } = require('../common/helper')

class ContactController {
  async createContact(req, res) {
    const result = await contactService.createContact(req.body, req.userId)
    return res
      .status(201)
      .send(SuccessResponceHandle(201, 'Contact created successfully', result))
  }

  async getContact(req, res) {
    const result = await contactService.getContact(
      parseInt(req.params.id),
      req.userId
    )
    return res
      .status(200)
      .send(
        SuccessResponceHandle(200, 'Contact retrieved successfully', result)
      )
  }

  async listContacts(req, res) {
    const result = await contactService.listContacts(
      parseInt(req.query.group_id),
      req.userId
    )
    return res
      .status(200)
      .send(
        SuccessResponceHandle(200, 'Contacts retrieved successfully', result)
      )
  }

  async updateContact(req, res) {
    const result = await contactService.updateContact(
      parseInt(req.params.id),
      req.body,
      req.userId
    )
    return res
      .status(200)
      .send(SuccessResponceHandle(200, 'Contact updated successfully', result))
  }

  async deleteContact(req, res) {
    const result = await contactService.deleteContact(
      parseInt(req.params.id),
      req.userId
    )
    return res
      .status(200)
      .send(SuccessResponceHandle(200, 'Contact deleted successfully', result))
  }

  async bulkImportContacts(req, res) {
    const { group_id, contacts } = req.body
    const result = await contactService.bulkImportContacts(
      group_id,
      contacts,
      req.userId
    )
    return res
      .status(201)
      .send(
        SuccessResponceHandle(201, 'Contacts imported successfully', result)
      )
  }

  async importContactsFromCSV(req, res) {
    let csvData = null

    if (req.file) {
      csvData = req.file.buffer
    }

    const csvText = req.body.csv_text || null
    const workspace_id = parseInt(req.body.workspace_id)
    const import_destination = req.body.import_destination
    const group_name = req.body.group_name || null
    const existing_group_id = req.body.existing_group_id
      ? parseInt(req.body.existing_group_id)
      : null

    const result = await contactService.importContactsFromCSV(
      {
        workspace_id,
        csv_data: csvData,
        csv_text: csvText,
        import_destination,
        group_name,
        existing_group_id
      },
      req.userId
    )

    return res
      .status(201)
      .send(
        SuccessResponceHandle(201, 'Contacts imported successfully', result)
      )
  }

  async searchContact(req, res) {
    const search = req.query.search
    const groupId = parseInt(req.params.group_id)
    const userId = req.userId
    const result = await contactService.searchContact(groupId, search, userId)
    return res
      .status(200)
      .send(SuccessResponceHandle(200, 'Contacts fetched successfully', result))
  }
}

module.exports = new ContactController()
