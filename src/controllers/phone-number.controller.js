const phoneNumberService = require('../services/phone-number.service')
const { SuccessResponceHandle } = require('../common/helper')

class PhoneNumberController {
  async createPhoneNumber(req, res) {
    const result = await phoneNumberService.createPhoneNumber(
      req.body,
      req.userId
    )
    return res
      .status(201)
      .send(
        SuccessResponceHandle(201, 'Phone number added successfully', result)
      )
  }

  async getPhoneNumber(req, res) {
    const result = await phoneNumberService.getPhoneNumber(
      parseInt(req.params.id),
      req.userId
    )
    return res
      .status(200)
      .send(
        SuccessResponceHandle(
          200,
          'Phone number retrieved successfully',
          result
        )
      )
  }

  async listPhoneNumbers(req, res) {
    const result = await phoneNumberService.listPhoneNumbers(
      parseInt(req.query.workspace_id),
      req.userId
    )
    return res
      .status(200)
      .send(
        SuccessResponceHandle(
          200,
          'Phone numbers retrieved successfully',
          result
        )
      )
  }

  async updatePhoneNumber(req, res) {
    const result = await phoneNumberService.updatePhoneNumber(
      parseInt(req.params.id),
      req.body,
      req.userId
    )
    return res
      .status(200)
      .send(
        SuccessResponceHandle(200, 'Phone number updated successfully', result)
      )
  }

  async deletePhoneNumber(req, res) {
    const result = await phoneNumberService.deletePhoneNumber(
      parseInt(req.params.id),
      req.userId
    )
    return res
      .status(200)
      .send(
        SuccessResponceHandle(200, 'Phone number deleted successfully', result)
      )
  }
}

module.exports = new PhoneNumberController()
