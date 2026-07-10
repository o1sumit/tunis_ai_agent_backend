const contactGroupService = require('../services/contact-group.service')
const { SuccessResponceHandle } = require('../common/helper')

class ContactGroupController {
  async createGroup(req, res) {
    const result = await contactGroupService.createGroup(req.body, req.userId)
    return res
      .status(201)
      .send(SuccessResponceHandle(201, 'Group created successfully', result))
  }

  async getGroup(req, res) {
    const result = await contactGroupService.getGroup(
      parseInt(req.params.id),
      req.userId
    )
    return res
      .status(200)
      .send(SuccessResponceHandle(200, 'Group retrieved successfully', result))
  }

  async listGroups(req, res) {
    const result = await contactGroupService.listGroups(
      parseInt(req.query.workspace_id),
      req.userId
    )
    return res
      .status(200)
      .send(SuccessResponceHandle(200, 'Groups retrieved successfully', result))
  }

  async updateGroup(req, res) {
    const result = await contactGroupService.updateGroup(
      parseInt(req.params.id),
      req.body,
      req.userId
    )
    return res
      .status(200)
      .send(SuccessResponceHandle(200, 'Group updated successfully', result))
  }

  async deleteGroup(req, res) {
    const result = await contactGroupService.deleteGroup(
      parseInt(req.params.id),
      req.userId
    )
    return res
      .status(200)
      .send(SuccessResponceHandle(200, 'Group deleted successfully', result))
  }
}

module.exports = new ContactGroupController()
